"use client";

import { useEffect, useState } from "react";

const GA_ID = "G-CE2YN7L263";
const KEY = "p3s-consent";

type W = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };

function loadGA() {
  if (typeof document === "undefined") return;
  if (document.getElementById("ga4-src")) return;
  const s = document.createElement("script");
  s.id = "ga4-src";
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
  const w = window as W;
  w.dataLayer = w.dataLayer || [];
  w.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments);
  };
  w.gtag("js", new Date());
  w.gtag("config", GA_ID);
}

export default function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let v: string | null = null;
    try {
      v = localStorage.getItem(KEY);
    } catch {
      /* storage indisponible */
    }
    if (v === "granted") loadGA();
    else if (v !== "denied") setShow(true);
  }, []);

  const choose = (granted: boolean) => {
    try {
      localStorage.setItem(KEY, granted ? "granted" : "denied");
    } catch {
      /* ignore */
    }
    if (granted) loadGA();
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-md rounded-2xl border border-white/10 bg-ink/95 p-4 text-white shadow-2xl backdrop-blur md:inset-x-auto md:bottom-4 md:right-4 md:p-5">
      <p className="text-sm leading-relaxed text-white/80">
        On utilise des cookies de mesure d&rsquo;audience pour comprendre comment le
        site est utilisé et l&rsquo;améliorer. Tu peux accepter ou refuser.
      </p>
      <div className="mt-3 flex items-center gap-3">
        <button
          type="button"
          onClick={() => choose(true)}
          className="rounded-full bg-lime px-5 py-2 text-sm font-semibold text-ink transition hover:brightness-95"
        >
          Accepter
        </button>
        <button
          type="button"
          onClick={() => choose(false)}
          className="rounded-full border border-white/25 px-5 py-2 text-sm text-white/80 transition hover:border-white/60"
        >
          Refuser
        </button>
      </div>
    </div>
  );
}
