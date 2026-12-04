"use client";
import {useEffect, useRef, useState, type FormEvent} from "react";
import {NEWSLETTER_PATH} from "@/lib/newsletter/shared";
import {STORE_URL} from "@/lib/landings";

const isStatic = process.env.NEXT_PUBLIC_NEWSLETTER_STATIC === "1";
const failure = "No hemos podido confirmar el alta. Inténtalo más tarde.";

function Signup({prefix}: {prefix: string}) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(isStatic ? "El registro no está disponible en esta versión." : "");
  const submitted = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitted.current || isStatic) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    if (!navigator.onLine) {
      setMessage("No hay conexión. Compruébala antes de volver a intentarlo.");
      return;
    }
    submitted.current = true;
    setBusy(true);
    setMessage("Comprobando el alta…");
    try {
      const response = await fetch(NEWSLETTER_PATH, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
          email: values.get("email"),
          consent: values.get("consent") === "yes",
          website: values.get("website") ?? "",
        }),
        redirect: "error",
        signal: AbortSignal.timeout(30000),
      });
      const {result} = await response.json() as {result?: string};
      if (response.ok && result === "confirmed") {
        form.reset();
        setMessage("Suscripción confirmada. ¡Gracias!");
      } else {
        setMessage(result === "invalid" ? "Revisa el email y marca la casilla de consentimiento."
          : result === "verification" ? "No pudimos verificar el envío. Recarga la página y vuelve a intentarlo."
          : result === "pending" ? "La suscripción todavía está pendiente de confirmación en Shopify."
          : failure);
      }
    } catch { setMessage(failure); }
    finally {
      submitted.current = false;
      setBusy(false);
    }
  }

  return <>
    <div><h2 id={prefix+"-title"}>Entérate de lo próximo</h2>
      <p>Déjanos tu email para recibir novedades de las colecciones <b className="brand">WOLF<span>STRGN</span></b>.</p></div>
    <form method="post" onSubmit={submit}
      onInvalid={() => setMessage("Revisa el email y marca la casilla de consentimiento.")}>
      <label htmlFor={prefix+"-email"}>Tu email</label>
      <input id={prefix+"-email"} type="email" name="email" autoComplete="email" inputMode="email" maxLength={254} required/>
      <div className="trap" aria-hidden="true"><label>Sitio web<input name="website" type="text" tabIndex={-1} autoComplete="off"/></label></div>
      <label className="consent"><input type="checkbox" required name="consent" value="yes"/>
        <span>Acepto recibir comunicaciones por email de WOLFSTRGN. He leído la <a href={STORE_URL+"/politica-de-privacidad"} target="_blank" rel="noopener noreferrer">política de privacidad</a>.</span></label>
      <button className="action" disabled={!ready || busy || isStatic} type="submit">{busy ? "Enviando…" : "Quiero enterarme"}</button>
      <p className="status" role="status">{message}</p>
    </form>
  </>;
}

export function Newsletter() {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (isStatic) return;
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
