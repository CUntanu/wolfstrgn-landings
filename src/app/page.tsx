import { GoogleMeasurement } from "@/components/landing/google-measurement";
import { Collection } from "@/components/landing/collection";
import { LaunchSignupLink } from "@/components/landing/newsletter";
import { STORE_URL } from "@/lib/landings";

const links = [
  ["Aviso legal", "aviso-legal"], ["Privacidad", "politica-de-privacidad"],
  ["Cookies", "politica-de-cookies"], ["Envíos", "politica-de-envio"],
  ["Devoluciones", "politica-de-devoluciones"], ["Condiciones", "terminos-de-servicio"],
];

function Brand() {
  return <span className="brand" aria-label="WOLFSTRGN">WOLF<span>STRGN</span></span>;
}

export default function Home() {
  return <>
    <a className="skip" href="#contenido">Saltar al contenido</a>
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="signature" href="#contenido" aria-label="WOLFSTRGN, inicio"><img src="./images/wolfstrgn-emblema.png" alt="" width="42" height="42" /><Brand /></a>
        <nav aria-label="Campaña"><a href="#coleccion">Ver prendas</a><a href={STORE_URL}>Ir a la tienda</a></nav>
      </div>
    </header>
    <main id="contenido">
      <section className="hero wrap" aria-labelledby="launch-title">
        <div className="hero-copy">
          <p className="hero-brand"><Brand /></p>
          <h1 id="launch-title">SILENCE<br /> THE LIMIT</h1>
          <p className="launch-line">Menos ruido. Más determinación.</p>
          <p className="launch-status">Disponible pronto para todo el mundo.</p>
          <LaunchSignupLink />
        </div>
        <figure className="hero-photo">
          <img src="./images/aura/presencia.webp" alt="El fundador de WOLFSTRGN con la camiseta Silence the Limit" width="772" height="1150" fetchPriority="high" />
        </figure>
      </section>
      <Collection />
    </main>
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <a className="signature" href="#contenido" aria-label="WOLFSTRGN, volver al inicio"><img src="./images/wolfstrgn-emblema.png" alt="" width="42" height="42" /><Brand /></a>
        <address>Avenida Niebla 32, 21830 Bonares, Huelva<br /><a href="mailto:hola@wolfstrgn.com">hola@wolfstrgn.com</a><br /><a href="tel:+34624534456">+34 624 53 44 56</a></address>
        <nav aria-label="Información legal y redes">
          <a href="https://www.tiktok.com/@wolfstrgn">TikTok</a>
          {links.map(([label, path]) => <a key={path} href={STORE_URL + "/" + path}>{label}</a>)}
          {process.env.NEXT_PUBLIC_WOLFSTRGN_MEASUREMENT === "true" && <GoogleMeasurement />}
        </nav>
      </div>
    </footer>
  </>;
}
