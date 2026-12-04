"use client";
import {useEffect, useState} from "react";
import {STORE_URL} from "@/lib/landings";

const looks = [
  {id:"11528673952086", photo:"top-aura", name:"Sujetador deportivo de mujer WOLFSTRGN | AURA"},
  {id:"11528703181142", photo:"aura", name:"Leggings de yoga de cintura alta WOLFSTRGN | AURA"},
  {id:"11528754528598", photo:"firma", name:"Sudadera con capucha unisex WOLFSTRGN | Firma"},
  {id:"11521472528726", photo:"icon", name:"Gorra premium ajustable WOLFSTRGN | Icon"},
];
const designs = [
  {name:"POWER", line:"Ayer no salió. Hoy vuelvo.", ids:["11531230118230","11531229036886"]},
  {name:"WATER", line:"Cambio el ritmo. Sigo mi camino.", ids:["11531230478678","11531226841430"]},
  {name:"ENERGY", line:"Las ganas me pillaron entrenando.", ids:["11531229692246"]},
  {name:"OXYGEN", line:"Respiro. Recupero mi ritmo.", ids:["11531230904662","11531226218838"]},
];
type Item = {id:string; handle:string; title:string; availableForSale:boolean; featuredImage:{url:string}|null;
  priceRange:{minVariantPrice:{amount:string;currencyCode:string}}};
const query = `query CampaignLooks($ids:[ID!]!) @inContext(country:ES, language:ES) {
  nodes(ids:$ids){... on Product{id title handle availableForSale featuredImage{url(transform:{maxWidth:720})} priceRange{minVariantPrice{amount currencyCode}}}}
}`;

export function Collection() {
  const [selected, setSelected] = useState("POWER");
  const [catalog, setCatalog] = useState<Map<string,Item> | null>(null);
  useEffect(() => {
    const campaignDesign = new URLSearchParams(window.location.search).get("diseno")?.toUpperCase();
    if (designs.some(d => d.name === campaignDesign)) setSelected(campaignDesign!);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    async function read() {
      const url = new URL("https://smuvkt-u2.myshopify.com/api/2026-10/graphql.json");
      url.searchParams.set("query", query);
      url.searchParams.set("variables", JSON.stringify({ids:[...looks.map(p=>p.id),...designs.flatMap(d=>d.ids)].map(id=>"gid://shopify/Product/"+id)}));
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
  const available = designs.map(d => ({
    ...d, products:d.ids.map(id=>catalog?.get("gid://shopify/Product/"+id)).filter((p):p is Item =>
      !!p?.availableForSale && !!p.featuredImage && p.title.split("|").at(-1)?.trim() === d.name)
  })).filter(d=>d.products.length);
  const design = available.find(d=>d.name===selected) ?? available[0];
  return <section className="teaser" id="coleccion">
    {design && <div className="design-story"><p className="eyebrow">TU PODER TIENE UN DISEÑO</p>
      <h2>¿Qué te mueve hoy?</h2>
      <div className="design-options" role="group" aria-label="Elige tu diseño">{available.map(d=>
        <button key={d.name} type="button" aria-pressed={d.name===design.name} onClick={()=>setSelected(d.name)}>{d.name}</button>)}</div>
      <div aria-live="polite"><h3>{design.line}</h3>
        <div className="design-photos">{design.products.map(p=><figure key={p.id} className="look">
          <img width="720" height="720" loading="lazy" decoding="async" src={p.featuredImage!.url} alt={p.title}/>
          <figcaption><a href={STORE_URL+"/products/"+encodeURIComponent(p.handle)}>{p.title}</a></figcaption>
        </figure>)}</div></div></div>}
    <h2>La colección <span className="brand">WOLF<span>STRGN</span></span></h2>
    <p>AURA de arriba abajo: sujetador y leggings a juego. Para después de entrenar, sudadera Firma y gorra Icon.</p>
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
