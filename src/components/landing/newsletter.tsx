"use client";
import {useEffect, useRef} from "react";

function shopifySignupUrl(value?: string) {
  if (!value) return null;
  try {
    const url = new URL(value);
    const validHost = ["checkout.wolfstrgn.com", "smuvkt-u2.myshopify.com"].includes(url.hostname);
    if (!validHost || url.protocol !== "https:" || url.port || url.username || url.password ||
        !/^\/pages\/[a-z0-9-]+\/?$/.test(url.pathname)) return null;
    return url.href;
  } catch { return null; }
}

const signupUrl = shopifySignupUrl(process.env.NEXT_PUBLIC_SHOPIFY_SIGNUP_URL);

function Signup({prefix, href}: {prefix: "signup" | "popup"; href: string | null}) {
  return <>
    <div><h2 id={prefix+"-title"}>Entérate de lo próximo</h2>
      <p>Recibe novedades de las colecciones <b className="brand">WOLF<span>STRGN</span></b>.</p></div>
    <div>
      {href ? <>
        <a id={prefix+"-link"} className="action" href={href}>Abrir formulario de suscripción <span aria-hidden="true">→</span></a>
        <p>Completa el formulario en Shopify y confirma la suscripción desde tu correo.</p>
      </> : <p>El registro por email aún no está abierto.</p>}
    </div>
  </>;
}

export function Newsletter() {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!signupUrl) return;
    const key = "wolfstrgn-newsletter-shown";
    try {
      if (sessionStorage.getItem(key)) return;
    } catch { /* The form remains available without storage. */ }
    const timer = window.setTimeout(() => {
      const modal = dialog.current;
      if (!modal || document.visibilityState !== "visible" || location.hash === "#aviso"
          || document.activeElement?.closest("form, dialog") || document.querySelector("dialog[open]")) return;
      modal.showModal();
      try { sessionStorage.setItem(key, "1"); } catch { /* Private browsing. */ }
    }, 4500);
    return () => window.clearTimeout(timer);
  }, []);

  return <>
    <section id="aviso" className="notice" aria-labelledby="signup-title"><Signup prefix="signup" href={signupUrl}/></section>
    {signupUrl && <dialog ref={dialog} className="signup-dialog" aria-labelledby="popup-title">
      <button className="dismiss" type="button" aria-label="Cerrar formulario" onClick={() => dialog.current?.close()}>Cerrar ×</button>
      <div className="notice"><Signup prefix="popup" href={signupUrl}/></div>
    </dialog>}
  </>;
}
