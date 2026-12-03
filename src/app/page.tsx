import {LaunchStatus} from "@/components/landing/launch-status";
import {STORE_URL} from "@/lib/landings";

const social = "https://www.tiktok.com/@wolfstrgn";
function Brand() {
  return <span className="brand">WOLF<span>STRGN</span></span>;
}
function Follow() {
  return <a className="action" href={social}>SIGUE EL LANZAMIENTO <span aria-hidden="true">↗</span></a>;
}
function Look({name, caption}: {name: string; caption: string}) {
  return <figure className={'look '+name}><img src={'./images/aura/'+name+'.webp'} alt={caption} width="1000" height="1000" loading="lazy"/><figcaption>{caption}</figcaption></figure>;
}
export default function Home() {
  return <>
    <a className="skip" href="#contenido">Saltar al contenido</a>
    <header><a className="signature" href="#contenido" aria-label="WOLFSTRGN, inicio"><img src="./images/logo-wolf.png" alt="" width="44" height="44"/><Brand/></a>
      <nav aria-label="Campaña"><a href="#manifiesto">Manifiesto</a><a href="#lanzamiento">Lanzamiento</a></nav></header>
    <main id="contenido">
      <section className="hero"><div className="lead"><p className="eyebrow"><Brand/> PRESENTA</p>
        <h1>TU AURA NO<br/>SE EXPLICA.<br/><em>SE EXPRESA.</em></h1>
        <p>No es hacer ruido. Es tener presencia.<br/>Una nueva etapa de <Brand/> está a punto de comenzar.</p>
        <a className="action" href="#aviso">QUIERO ENTERARME <span aria-hidden="true">↓</span></a></div>
        <figure className="hero-photo"><img src="./images/aura/presencia.webp" alt="El fundador de WOLFSTRGN con la camiseta Silence the Limit" width="772" height="1150" fetchPriority="high"/></figure>
      </section>
      <section id="manifiesto" aria-label="Manifiesto"><div className="manifest"><h2>SIENTE TU ENERGÍA.</h2><p className="line">PROTEGE TU ESPACIO.</p></div>
        <div className="spread"><Look name="firma" caption="Sudadera con capucha unisex · Firma"/><div><h2>ÚNICO.<br/><em>PORQUE NO IMITAS.</em></h2><p className="line">DOMINA TU ESTADO.</p>
        <p>Tu estilo no necesita permiso.<br/>Tu presencia no necesita explicación.<br/><Brand/>. Tu energía. Tus reglas.</p></div></div></section>
      <section className="teaser"><h2>LO QUE VIENE<br/><em>TIENE PRESENCIA.</em></h2>
        <div className="looks"><Look name="aura" caption="Leggings de yoga de cintura alta · AURA"/><Look name="icon" caption="Gorra ajustable · Icon"/></div></section>
      <section className="launch" id="lanzamiento"><p className="eyebrow">SIENTE TU ENERGÍA. PROTÉGELA. EXPRESA TU AURA.</p><h2>MODO ALPHA:<br/><em>A PUNTO DE ACTIVARSE.</em></h2><LaunchStatus/></section>
      <section id="aviso" className="notice"><div><h2>SÉ DE LOS PRIMEROS<br/>EN ENTERARTE.</h2><p>Recibe el aviso del lanzamiento de <Brand/>.</p></div>
        <div><p>TikTok · @wolfstrgn</p><Follow/></div></section>
      <section className="closing"><h2>NO ES HACER RUIDO.<br/><em>ES TENER PRESENCIA.</em></h2><p><Brand/>.<br/>TU ENERGÍA. TUS REGLAS.</p><Follow/></section>
    </main>
    <footer><Brand/><address>Avenida Niebla 32, 21830 Bonares, Huelva<br/><a href="mailto:contact.wolfstrgn@gmail.com">contact.wolfstrgn@gmail.com</a><br/><a href="tel:+34624534456">+34 624 53 44 56</a></address>
      <nav aria-label="Información legal">{[["Aviso legal","aviso-legal"],["Privacidad","politica-de-privacidad"],["Cookies","politica-de-cookies"],["Envíos","politica-de-envio"],["Devoluciones","politica-de-devoluciones"],["Condiciones","terminos-de-servicio"]].map(([label,path]) => <a key={path} href={STORE_URL+"/"+path}>{label}</a>)}</nav></footer>
  </>;
}
