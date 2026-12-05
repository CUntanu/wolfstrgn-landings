import { STORE_URL } from "@/lib/landings";
import { getCatalogPrices } from "@/lib/catalog-prices";

const pieces = [
  {
    "name": "Camiseta deportiva",
    "description": "Malla transpirable de 140 g/m² y mangas raglán. Estampado en el pecho y emblema en espalda y manga.",
    "handle": "unisex-sports-jersey",
    "views": [
      {
        "label": "Frente",
        "alt": "Camiseta negra con SILENCE THE LIMIT en el pecho",
        "url": "https://cdn.shopify.com/s/files/1/1063/0404/5398/files/unisex-sports-jersey-black-front-6b0f0277d8e0c.jpg?v=1796145795",
        "width": 2000,
        "height": 2000
      },
      {
        "label": "Espalda",
        "alt": "Espalda de la camiseta con el emblema plateado y dorado",
        "url": "https://cdn.shopify.com/s/files/1/1063/0404/5398/files/unisex-sports-jersey-black-back-6b0f0277da3aa.jpg?v=1796145795",
        "width": 2000,
        "height": 2000
      },
      {
        "label": "Manga",
        "alt": "Vista lateral del emblema de la manga",
        "url": "https://cdn.shopify.com/s/files/1/1063/0404/5398/files/unisex-sports-jersey-black-left-6b0f0277dabca.jpg?v=1796145794",
        "width": 2000,
        "height": 2000
      }
    ]
  },
  {
    "name": "Sudadera oversize",
    "description": "Felpa interior. 80 % algodón y 20 % poliéster reciclado. Emblema en el pecho y estampado en la espalda.",
    "handle": "unisex-oversized-hoodie",
    "views": [
      {
        "label": "Frente",
        "alt": "Sudadera negra con capucha y emblema en el pecho",
        "url": "https://cdn.shopify.com/s/files/1/1063/0404/5398/files/unisex-relax-hoodie-black-front-6b0e7d0ab9679.jpg?v=1796111648",
        "width": 2000,
        "height": 2000
      },
      {
        "label": "Espalda",
        "alt": "Espalda de la sudadera con estampado SILENCE THE LIMIT",
        "url": "https://cdn.shopify.com/s/files/1/1063/0404/5398/files/unisex-relax-hoodie-black-back-6b0e7d0abb63e.jpg?v=1796111649",
        "width": 2000,
        "height": 2000
      }
    ]
  },
  {
    "name": "Camiseta clásica",
    "description": "Algodón en la versión negra y estampado frontal SILENCE THE LIMIT.",
    "handle": "camiseta-clasica-unisex-2",
    "views": [
      {
        "label": "Frente",
        "alt": "Camiseta clásica negra con estampado frontal",
        "url": "https://cdn.shopify.com/s/files/1/1063/0404/5398/files/wolfstrgn-gray-fdb9a021.png?v=1796310600",
        "width": 1024,
        "height": 1024
      },
      {
        "label": "Espalda",
        "alt": "Espalda lisa de la camiseta clásica negra",
        "url": "https://cdn.shopify.com/s/files/1/1063/0404/5398/files/wolfstrgn-back-80258460.png?v=1796309287",
        "width": 1024,
        "height": 1024
      }
    ]
  },
  {
    "name": "Sudadera sin capucha",
    "description": "Tejido preencogido de algodón y poliéster, con cuello redondo y estampado frontal SILENCE THE LIMIT.",
    "handle": "sudadera-unisex",
    "views": [
      {
        "label": "Frente",
        "alt": "Sudadera negra de cuello redondo con estampado frontal",
        "url": "https://cdn.shopify.com/s/files/1/1063/0404/5398/files/wolfstrgn-sweatshirt-gray-51cf2d38.png?v=1796306796",
        "width": 1024,
        "height": 1024
      },
      {
        "label": "Espalda",
        "alt": "Espalda lisa de la sudadera negra",
        "url": "https://cdn.shopify.com/s/files/1/1063/0404/5398/files/wolfstrgn-back-a299a1e4.png?v=1796309286",
        "width": 1024,
        "height": 1024
      }
    ]
  }
] as const;

export async function Collection() {
  const prices = await getCatalogPrices(pieces.map(({ handle }) => handle));
  const euros = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", minimumFractionDigits: 2 });
  return (
    <section className="collection wrap" id="coleccion" aria-labelledby="collection-title">
      <div className="collection-intro">
        <p className="kicker">PIEZAS EN LA TIENDA</p>
        <h2 id="collection-title">Silence the Limit</h2>
        <p>La campaña se estrena próximamente. Mientras tanto, descubre las prendas Silence the Limit que ya forman parte del catálogo de WOLFSTRGN.</p>
      </div>
      <div className="pieces">
        {pieces.map((piece) => {
          const price = prices.get(piece.handle);
          return (
          <article className="piece" key={piece.handle}>
            <div className="piece-heading">
              <h3>{piece.name}</h3>
              <p>{piece.description}</p>
              {price && <p className="piece-price">{piece.handle !== "sudadera-unisex" ? "Desde " : ""}{euros.format(price.amount)}</p>}
            </div>
            <div className={piece.views.length === 3 ? "views views-detail" : "views"}>
              {piece.views.map((view) => (
                <figure key={view.label}>
                  <img src={view.url} alt={view.alt} width={view.width} height={view.height} loading="lazy" decoding="async" />
                  <figcaption>{view.label}</figcaption>
                </figure>
              ))}
            </div>
            <a className="product-link" href={STORE_URL + "/products/" + piece.handle}
              aria-label={`Ver tallas y comprar: ${piece.name.toLowerCase()}`}>Ver tallas y comprar <span aria-hidden="true">→</span></a>
          </article>
          );
        })}
      </div>
      <p className="image-note">Imágenes de catálogo. Consulta tallas y disponibilidad en cada ficha.</p>
    </section>
  );
}
