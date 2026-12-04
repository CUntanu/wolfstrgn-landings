"use client";
import {useEffect, useRef, useState, type FormEvent} from "react";
import {STORE_URL} from "@/lib/landings";

function Signup({prefix}: {prefix: string}) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const submitted = useRef(false);

  useEffect(() => {
    function restore() {
      submitted.current = false;
      setBusy(false);
      setMessage("");
    }
    window.addEventListener("pageshow", restore);
    return () => window.removeEventListener("pageshow", restore);
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    const form = event.currentTarget;
    const values = new FormData(form);
    if (submitted.current || values.get("website")) {
      event.preventDefault();
      return;
    }
    if (!navigator.onLine) {
      event.preventDefault();
      setMessage("No hay conexión. Compruébala antes de volver a intentarlo.");
      return;
    }
    submitted.current = true;
    setBusy(true);
    setMessage("Enviando tu solicitud a Shopify…");
    // A native navigation lets Shopify validate the request and present its own
    // confirmation, errors or spam challenge. A local redirect is not a receipt.
  }

  return <>
    <div><h2 id={prefix+"-title"}>Entérate de lo próximo</h2>
      <p>Déjanos tu email para recibir novedades de las colecciones <b className="brand">WOLF<span>STRGN</span></b>.</p></div>
    <form method="post" action="https://checkout.wolfstrgn.com/contact#contact_form" onSubmit={submit}
      onInvalid={() => setMessage("Revisa el email y marca la casilla de consentimiento.")}>
      <input type="hidden" name="form_type" value="customer"/>
      <input type="hidden" name="utf8" value="✓"/>
      <label htmlFor={prefix+"-email"}>Tu email</label>
      <input id={prefix+"-email"} type="email" name="contact[email]" autoComplete="email" inputMode="email" maxLength={254} required/>
      <div className="trap" aria-hidden="true"><label>Sitio web<input name="website" type="text" tabIndex={-1} autoComplete="off"/></label></div>
      <label className="consent"><input type="checkbox" required name="consent" value="yes"/>
        <span>Acepto recibir comunicaciones por email de WOLFSTRGN. He leído la <a href={STORE_URL+"/politica-de-privacidad"} target="_blank" rel="noopener noreferrer">política de privacidad</a>.</span></label>
      <button className="action" disabled={busy} type="submit">{busy ? "Enviando…" : "Quiero enterarme"}</button>
      <p className="status" role="status">{message}</p>
      <p><a href="https://checkout.wolfstrgn.com/#contact_form">Abrir el formulario oficial de suscripción</a></p>
    </form>
  </>;
}

export function Newsletter() {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const key = "wolfstrgn-newsletter-shown";
    try {
      if (sessionStorage.getItem(key)) return;
    } catch { /* Storage is optional for the form. */ }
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
    <section id="aviso" className="notice" aria-labelledby="signup-title"><Signup prefix="signup"/></section>
    <dialog ref={dialog} className="signup-dialog" aria-labelledby="popup-title">
      <button className="dismiss" type="button" aria-label="Cerrar formulario" onClick={() => dialog.current?.close()}>Cerrar ×</button>
      <div className="notice"><Signup prefix="popup"/></div>
    </dialog>
  </>;
}
