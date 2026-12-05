"use client";
import {useEffect, useRef} from "react";

const SIGNUP_URL = "https://checkout.wolfstrgn.com/pages/contacto?view=wolfstrgn-newsletter";

function Signup({prefix, close}: {prefix: "signup" | "popup"; close?: () => void}) {
  return <>
    <div><h2 id={prefix+"-title"}>Entérate de lo próximo</h2>
      <p>Recibe novedades de las colecciones <b className="brand">WOLF<span>STRGN</span></b>.</p></div>
    <div>
      <p>Completa la suscripción en nuestra tienda y confírmala por correo.</p>
      <a id={prefix+"-subscribe"} className="action" href={SIGNUP_URL}>Solicitar suscripción <span aria-hidden="true">↗</span></a>
      <a href="#coleccion" onClick={close}>Ver la colección</a>
    </div>
  </>;
}

export function Newsletter() {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const key = "wolfstrgn-launch-newsletter-notice";
    try { if (sessionStorage.getItem(key)) return; } catch {}
    const timer = window.setTimeout(() => {
      const modal = dialog.current;
      if (!modal || document.visibilityState !== "visible" || location.hash === "#aviso"
          || document.activeElement?.closest("form, dialog") || document.querySelector("dialog[open]")) return;
      modal.showModal();
      try { sessionStorage.setItem(key, "1"); } catch {}
    }, 4500);
    return () => window.clearTimeout(timer);
  }, []);

  return <>
    <section id="aviso" className="notice" aria-labelledby="signup-title"><Signup prefix="signup"/></section>
    <dialog ref={dialog} className="signup-dialog" aria-labelledby="popup-title">
      <button className="dismiss" type="button" aria-label="Cerrar formulario" onClick={() => dialog.current?.close()}>Cerrar ×</button>
      <div className="notice"><Signup prefix="popup" close={() => dialog.current?.close()}/></div>
    </dialog>
  </>;
}
