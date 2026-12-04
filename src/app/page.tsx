import {Collection} from "@/components/landing/collection";
import {Newsletter} from "@/components/landing/newsletter";
import {STORE_URL} from "@/lib/landings";


function Brand() {
  return <span className="brand">WOLF<span>STRGN</span></span>;
}
export default function Home() {
  return <>
    <a className="skip" href="#contenido">Saltar al contenido</a>
    <header><a className="signature" href="#contenido" aria-label="WOLFSTRGN, inicio"><img src="./images/logo-wolf.png" alt="" width="44" height="44"/><Brand/></a>
      <nav aria-label="Campaña"><a href="#coleccion">Colección</a><a href="#aviso">Novedades</a></nav></header>
    <main id="contenido">
      <section className="hero"><div className="lead"><p className="eyebrow"><Brand/> PRESENTA</p>
        <h1>TU AURA NO<br/>SE EXPLICA.<br/><em>SE EXPRESA.</em></h1>
        <p>Silence the Limit, en la camiseta del fundador. Descubre la colección dentro y fuera del entrenamiento.</p>
        <a className="action" href="#aviso">QUIERO ENTERARME <span aria-hidden="true">↓</span></a></div>
        <figure className="hero-photo"><img src="./images/aura/presencia.webp" alt="El fundador de WOLFSTRGN con la camiseta Silence the Limit" width="772" height="1150" fetchPriority="high"/></figure>
      </section>
      <Collection/>
      <Newsletter/>
      <section className="closing"><h2>NO ES HACER RUIDO.<br/><em>ES TENER PRESENCIA.</em></h2>
        <a className="action" href="#aviso">Quiero enterarme <span aria-hidden="true">↑</span></a></section>
    </main>
    <footer><Brand/><address>Avenida Niebla 32, 21830 Bonares, Huelva<br/><a href="mailto:hola@wolfstrgn.com">hola@wolfstrgn.com</a><br/><a href="tel:+34624534456">+34 624 53 44 56</a></address>
      <nav aria-label="Información legal y redes"><a href="https://www.tiktok.com/@wolfstrgn">TikTok</a>{[["Aviso legal","aviso-legal"],["Privacidad","politica-de-privacidad"],["Cookies","politica-de-cookies"],["Envíos","politica-de-envio"],["Devoluciones","politica-de-devoluciones"],["Condiciones","terminos-de-servicio"]].map(([label,path]) => <a key={path} href={STORE_URL+"/"+path}>{label}</a>)}</nav></footer>
  </>;
}
