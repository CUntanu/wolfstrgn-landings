"use client";
import {useEffect, useState} from "react";

// Set one confirmed ISO 8601 instant, including Z or a numeric UTC offset, before building.
const launchAt = process.env.NEXT_PUBLIC_LAUNCH_AT;
const instant = launchAt && /(?:Z|[+-]\d{2}:\d{2})$/i.test(launchAt) ? Date.parse(launchAt) : NaN;

export function LaunchStatus() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    if (!Number.isFinite(instant)) return;
    let timer: ReturnType<typeof setTimeout>;
    function tick() {
      const current = Date.now();
      setNow(current);
      if (current < instant) timer = setTimeout(tick, Math.min(1000, instant - current));
    }
    tick();
    return () => clearTimeout(timer);
  }, []);
  if (!Number.isFinite(instant)) return <p className="launch-state">EL INICIO SE ACERCA</p>;
  const when = new Intl.DateTimeFormat("es-ES", {timeZone: "Europe/Madrid", dateStyle: "long", timeStyle: "short"}).format(instant);
  const seconds = Math.max(0, Math.ceil((instant - (now ?? instant)) / 1000));
  return <div><time dateTime={launchAt}>{when} · Hora de Madrid (Europe/Madrid)</time>
    {now !== null && (seconds ? <p className="launch-state" role="timer">
      {Math.floor(seconds / 86400)} d · {Math.floor(seconds / 3600) % 24} h · {Math.floor(seconds / 60) % 60} min · {seconds % 60} s
    </p> : <p className="launch-state">Consulta las novedades del lanzamiento</p>)}</div>;
}
