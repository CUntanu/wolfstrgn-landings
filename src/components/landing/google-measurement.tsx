"use client";

import { useEffect, useState } from "react";

type Choice = "accepted" | "rejected";
const preference = "wolfstrgn-ad-measurement-v1";
const disabledKey = "ga-disable-GT-PHRS3Z94";
const tag = "GT-PHRS3Z94";

export function GoogleMeasurement() {
  const [choice, setChoice] = useState<Choice | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem(preference); } catch { /* No persistent choice. */ }
    if (saved === "accepted" || saved === "rejected") setChoice(saved);
    else setOpen(true);
  }, []);

  useEffect(() => {
    if (choice !== "accepted" || document.getElementById("wolfstrgn-google-tag")) return;
    const w = window as Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
    w.dataLayer ??= [];
    w.gtag = function () { w.dataLayer?.push(arguments); };
    w.gtag("consent", "default", { ad_storage: "denied", analytics_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    w.gtag("consent", "update", { ad_storage: "granted", analytics_storage: "granted", ad_user_data: "denied", ad_personalization: "denied" });
    w.gtag("js", new Date());
    w.gtag("config", tag, { cookie_domain: "none", allow_google_signals: false, allow_ad_personalization_signals: false });
    const script = document.createElement("script");
    script.async = true;
    script.id = "wolfstrgn-google-tag";
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + tag;
    document.head.append(script);
  }, [choice]);

  function choose(next: Choice) {
    try { localStorage.setItem(preference, next); } catch { /* Choice applies for this visit. */ }
    if (next === "rejected" && choice === "accepted") {
      Object.assign(window, { [disabledKey]: true });
      // Only remove this host's Google measurement cookies; leave store cookies untouched.
      for (const entry of document.cookie.split(";")) {
        const name = entry.split("=")[0].trim();
        if (/^(_ga($|_)|_gcl_)/.test(name)) document.cookie = `${name}=; Path=/; Max-Age=0; SameSite=Lax`;
      }
      window.location.reload();
      return;
    }
    setChoice(next);
    setOpen(false);
  }

  return <div className="measurement">
    <button type="button" className="measurement-link" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="measurement-options">Preferencias de cookies</button>
    <section className="measurement-options" id="measurement-options" aria-label="Preferencias de medición" hidden={!open}>
      <strong>Medición opcional</strong>
      <p>Con tu permiso, usamos la etiqueta de Google para medir visitas y el rendimiento de las campañas. Puedes cambiar de opinión en cualquier momento.</p>
      <a href="https://www.wolfstrgn.com/politica-de-cookies">Política de cookies</a>
      <div className="measurement-actions">
        <button type="button" onClick={() => choose("rejected")}>Rechazar medición</button>
        <button type="button" onClick={() => choose("accepted")}>Aceptar medición</button>
      </div>
    </section>
  </div>;
}
