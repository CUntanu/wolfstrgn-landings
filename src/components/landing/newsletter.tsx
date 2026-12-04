"use client";
import {useEffect, useRef} from "react";

function Signup({prefix, close}: {prefix: "signup" | "popup"; close?: () => void}) {
  return <>
    <div><h2 id={prefix+"-title"}>Entérate de lo próximo</h2>
      <p>Recibe novedades de las colecciones <b className="brand">WOLF<span>STRGN</span></b>.</p></div>
    <div>
      <p id={prefix+"-status"}><strong>Registro aún no disponible</strong></p>
      <fieldset disabled aria-describedby={prefix+"-status"} style={{border: 0, padding: 0, margin: "0 0 16px", minWidth: 0}}>
        <label htmlFor={prefix+"-email"}>Tu correo electrónico</label>
        <input id={prefix+"-email"} type="email" placeholder="correo@ejemplo.com"
          style={{display:"block",width:"100%",maxWidth:420,padding:12,marginTop:8,background:"#181818",color:"#fff",border:"1px solid #96948a",borderRadius:4}}/>
        <label className="consent"><input type="checkbox"/> Acepto recibir novedades de WOLFSTRGN por email.</label>
        <button type="button" className="action" disabled>No disponible</button>
      </fieldset>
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
