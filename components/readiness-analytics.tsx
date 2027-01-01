"use client";
import Script from "next/script";
import { useEffect, useState } from "react";
import { COSIL_GOOGLE_TAG, READINESS_ANALYTICS_CONSENT, trackReadinessEvent } from "@/lib/readiness-analytics";
export function ReadinessAnalytics() {
  const [consent, setConsent] = useState<string | null>("pending");
  useEffect(() => {
    try { setConsent(localStorage.getItem(READINESS_ANALYTICS_CONSENT)); } catch { setConsent("deny"); }
  }, []);
  function choose(value: "allow" | "deny") {
    try { localStorage.setItem(READINESS_ANALYTICS_CONSENT, value); } catch { /* Optional storage. */ }
    setConsent(value);
  }
  return <>
    {consent === "allow" ? <Script src={`https://www.googletagmanager.com/gtag/js?id=${COSIL_GOOGLE_TAG}`} strategy="afterInteractive" onLoad={() => {
      window.dataLayer = window.dataLayer || [];
      window.gtag = (...args: unknown[]) => { window.dataLayer?.push(args); };
      window.gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
      window.gtag("set", "linker", { domains: ["cosilsolutions.co.uk", "readiness.cosilsolutions.co.uk"], accept_incoming: true });
      window.gtag("js", new Date());
      window.gtag("config", COSIL_GOOGLE_TAG, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false });
      trackReadinessEvent("readiness_visit");
    }} /> : null}
    {consent === null ? <aside aria-label="Optional usage statistics" className="fixed bottom-3 left-3 right-3 z-50 mx-auto max-w-xl rounded-xl border bg-white p-4 text-sm text-zinc-800 shadow-lg">
      <p>May we collect anonymous usage statistics? Assessment answers are never sent to analytics. Your choice does not affect access.</p>
      <div className="mt-3 flex flex-wrap gap-3">
        <button type="button" className="rounded bg-[#0B2545] px-4 py-2 text-white" onClick={() => choose("allow")}>Allow statistics</button>
        <button type="button" className="rounded border px-4 py-2" onClick={() => choose("deny")}>Decline</button>
        <a className="self-center underline" href="https://cosilsolutions.co.uk/privacy-policy/">Privacy policy</a>
      </div>
    </aside> : null}
    {consent !== null && consent !== "pending" ? <button type="button" className="fixed bottom-2 left-3 z-40 rounded border bg-white px-2 py-1 text-xs text-zinc-700" onClick={() => {
      window.gtag?.("consent", "update", { analytics_storage: "denied" });
      try { localStorage.removeItem(READINESS_ANALYTICS_CONSENT); } catch { /* Optional storage. */ }
      setConsent(null);
    }}>Statistics preferences</button> : null}
  </>;
}

