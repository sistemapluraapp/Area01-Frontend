"use client";
import { useEffect, useState } from "react";
import { LANDING_API } from "./shared/endpoints";
import { EVENTO_CONSENTIMENTO, obterConsentimento, type Consentimento } from "@/lib/cookies";

function send(payload: Record<string, unknown>) {
  const body = JSON.stringify(payload);
  if (navigator.sendBeacon) navigator.sendBeacon(`${LANDING_API}/track`, new Blob([body], { type: "text/plain" }));
  else fetch(`${LANDING_API}/track`, { method: "POST", body, keepalive: true, headers: { "content-type": "text/plain" } });
}

/** Registra a visita da página e cliques em elementos com data-track. Sem cookies.
 *  Só roda com consentimento de "Estatísticas" (aviso de cookies); se a pessoa
 *  ainda não escolheu, começa assim que ela aceitar. */
export function Tracker({ pageId }: { pageId?: string }) {
  const [permitido, setPermitido] = useState(false);
  useEffect(() => {
    setPermitido(!!obterConsentimento()?.estatisticas);
    const aoMudar = (e: Event) => setPermitido((e as CustomEvent<Consentimento>).detail.estatisticas);
    window.addEventListener(EVENTO_CONSENTIMENTO, aoMudar);
    return () => window.removeEventListener(EVENTO_CONSENTIMENTO, aoMudar);
  }, []);

  useEffect(() => {
    if (!permitido) return;
    const url = new URL(window.location.href);
    const utm = {
      source: url.searchParams.get("utm_source") ?? undefined,
      medium: url.searchParams.get("utm_medium") ?? undefined,
      campaign: url.searchParams.get("utm_campaign") ?? undefined,
    };
    try {
      if (utm.source) sessionStorage.setItem("fp_utm", JSON.stringify(utm));
    } catch {}
    let stored: Partial<typeof utm> = {};
    try {
      stored = JSON.parse(sessionStorage.getItem("fp_utm") || "{}");
    } catch {}
    send({ t: "view", page_id: pageId ?? null, path: url.pathname, referrer: document.referrer || null, utm: utm.source ? utm : stored, w: window.innerWidth });

    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-track]");
      if (!el) return;
      const [kind, ...rest] = (el.dataset.track ?? "").split(":");
      send({ t: "click", page_id: pageId ?? null, path: url.pathname, target: el.dataset.track, label: rest.join(":") || kind });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, [pageId, permitido]);
  return null;
}
