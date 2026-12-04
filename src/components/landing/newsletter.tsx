"use client";
import {useEffect, useRef, useState} from "react";

// This is an explicit test entry, not a feature announcement. Shopify
// renders the actual form exclusively in its unpublished theme preview.
const testSignup = "https://checkout.wolfstrgn.com/pages/contacto?preview_theme_id=208835608918&view=wolfstrgn-newsletter";
function Signup({prefix, href}: {prefix: "signup" | "popup"; href: string | null}) {
  return <>
    <div><h2 id={prefix+"-title"}>Entérate de lo próximo</h2>
      <p>Recibe novedades de las colecciones <b className="brand">WOLF<span>STRGN</span></b>.</p></div>
    <div>
      {href ? <>
        <a id={prefix+"-link"} className="action" href={href}>Abrir formulario de suscripción <span aria-hidden="true">→</span></a>
        <p>Prueba de suscripción. Usa solo el correo de prueba. Shopify todavía no ha verificado el flujo.</p>
      </> : <p>El registro por email aún no está abierto.</p>}
    </div>
  </>;
}

export function Newsletter() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [signupUrl, setSignupUrl] = useState<string | null>(null);
  useEffect(() => {
    if (new URLSearchParams(location.search).get("prueba") === "registro-wolfstrgn") {
      setSignupUrl(testSignup);
    }
  }, []);
  useEffect(() => {
    if (!signupUrl) return;
    const key = "wolfstrgn-newsletter-test-shown";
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
  }, [signupUrl]);

  if (!signupUrl) return null;
  return <>
    <section id="aviso" className="notice" aria-labelledby="signup-title"><Signup prefix="signup" href={signupUrl}/></section>
    {signupUrl && <dialog ref={dialog} className="signup-dialog" aria-labelledby="popup-title">
      <button className="dismiss" type="button" aria-label="Cerrar formulario" onClick={() => dialog.current?.close()}>Cerrar ×</button>
      <div className="notice"><Signup prefix="popup" href={signupUrl}/></div>
    </dialog>}
  </>;
}
