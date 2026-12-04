"use client";
import {useEffect, useState} from "react";
import {STORE_URL} from "@/lib/landings";

const looks = [
  {id:"11528673952086", photo:"top-aura", name:"Sujetador deportivo de mujer WOLFSTRGN | AURA"},
  {id:"11528703181142", photo:"aura", name:"Leggings de yoga de cintura alta WOLFSTRGN | AURA"},
  {id:"11528754528598", photo:"firma", name:"Sudadera con capucha unisex WOLFSTRGN | Firma"},
  {id:"11521472528726", photo:"icon", name:"Gorra premium ajustable WOLFSTRGN | Icon"},
];
type Item = {id:string; handle:string; title:string; availableForSale:boolean;
  priceRange:{minVariantPrice:{amount:string;currencyCode:string}}};
const query = `query CampaignLooks($ids:[ID!]!) @inContext(country:ES, language:ES) {
  nodes(ids:$ids){... on Product{id title handle availableForSale priceRange{minVariantPrice{amount currencyCode}}}}
}`;

export function Collection() {
  const [catalog, setCatalog] = useState<Map<string,Item> | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    async function read() {
      const url = new URL("https://smuvkt-u2.myshopify.com/api/2026-10/graphql.json");
      url.searchParams.set("query", query);
      url.searchParams.set("variables", JSON.stringify({ids:looks.map(p=>"gid://shopify/Product/"+p.id)}));
      const response = await fetch(url, {signal:controller.signal});
      if (!response.ok) return;
      const result = await response.json();
      if (!result.errors && Array.isArray(result.data?.nodes)) {
        const products = (result.data.nodes as (Item|null)[]).filter((p):p is Item => !!p);
        setCatalog(new Map(products.map(p=>[p.id,p])));
      }
    }
    read().catch(()=>{}).finally(()=>clearTimeout(timeout));
    return () => {clearTimeout(timeout);controller.abort();};
  }, []);
  return <section className="teaser" id="coleccion"><h2>La colección <span className="brand">WOLF<span>STRGN</span></span></h2>
    <p>El sujetador y los leggings AURA comparten diseño. La sudadera Firma y la gorra Icon son prendas independientes.</p>
    <div className="looks">{looks.map(look=>{
      const product = catalog?.get("gid://shopify/Product/"+look.id);
      if (catalog && !product) return null;
      const money = product?.priceRange.minVariantPrice;
      const name = product?.title || look.name;
      return <figure className="look" key={look.id}><img loading="lazy" decoding="async" width="800" height="800" src={"./images/aura/"+look.photo+".webp"} alt={name}/>
        <figcaption>{product ? <a href={STORE_URL+"/products/"+encodeURIComponent(product.handle)}>{name}</a> : name}
        {product && money && <small>Desde {new Intl.NumberFormat("es-ES",{style:"currency",currency:money.currencyCode}).format(Number(money.amount))} · {product.availableForSale ? "Disponible" : "Agotado"}</small>}</figcaption></figure>;
    })}</div></section>;
}
