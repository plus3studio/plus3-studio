"use client";

import { useEffect, useRef, useState } from "react";

type Step = {
  n: number;
  label: string;
  desc: string;
  icon: React.ReactNode;
};

const I = {
  com: <path d="M3 11l18-7-4 18-5-6-4 4V12z" />,
  eye: (
    <>
      <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  media: (
    <>
      <path d="M4 5h13v14H4z" />
      <path d="M17 9h3v8a2 2 0 0 1-2 2M7 9h6M7 13h6M7 17h4" />
    </>
  ),
  hands: <path d="M3 12l4-4 4 4 3-3 4 4M2 12l5 5h4l3-3M13 9l3-3 5 5-3 3" />,
  trophy: (
    <>
      <path d="M7 4h10v4a5 5 0 0 1-10 0V4z" />
      <path d="M7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3M9 15h6M8 20h8M12 17v3" />
    </>
  ),
  deal: (
    <>
      <path d="M12 3l2.5 2 3.2-.3.7 3.1 2.6 1.9-1.5 2.8 1.5 2.8-2.6 1.9-.7 3.1-3.2-.3L12 21l-2.5-2-3.2.3-.7-3.1L3 14.3l1.5-2.8L3 8.7l2.6-1.9.7-3.1 3.2.3z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
  euro: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M15 8.5A4 4 0 0 0 9 11h5M9 13h5a4 4 0 0 1-5.5 2.3M7.5 11H14M7.5 13H13" />
    </>
  ),
};

const STEPS: Step[] = [
  {
    n: 1,
    label: "Investir dans la communication",
    desc: "Un investissement, pas une dépense : photo, vidéo et vraie direction artistique.",
    icon: I.com,
  },
  {
    n: 2,
    label: "Gagner en visibilité",
    desc: "Un contenu soigné est vu, partagé et remarqué sur les réseaux.",
    icon: I.eye,
  },
  {
    n: 3,
    label: "Intérêt des médias & e-réputation",
    desc: "Les médias relaient, votre image en ligne se renforce.",
    icon: I.media,
  },
  {
    n: 4,
    label: "Intérêt des clubs & des agents",
    desc: "Une image professionnelle attire l'œil des clubs et des agents.",
    icon: I.hands,
  },
  {
    n: 5,
    label: "De meilleures opportunités",
    desc: "Transferts, essais, sélections : les portes s'ouvrent.",
    icon: I.trophy,
  },
  {
    n: 6,
    label: "Sponsors & partenaires",
    desc: "Votre visibilité séduit les marques et génère des partenariats.",
    icon: I.deal,
  },
  {
    n: 7,
    label: "Des revenus supplémentaires",
    desc: "Ces contrats vous rapportent… de quoi réinvestir dans la com. Le cercle repart, en plus grand.",
    icon: I.euro,
  },
];

function tint(i: number) {
  const t = i / (STEPS.length - 1);
  const r = Math.round(245 + (255 - 245) * t);
  const g = Math.round(242 + (217 - 242) * t);
  const b = Math.round(236 + (217 - 236) * t);
  return `rgb(${r}, ${g}, ${b})`;
}

const R = 30; // rayon des pastilles (% du conteneur)
function node(i: number) {
  const a = (-90 + (360 / STEPS.length) * i) * (Math.PI / 180);
  return { cos: Math.cos(a), sin: Math.sin(a), x: 50 + R * Math.cos(a), y: 50 + R * Math.sin(a) };
}

function Pastille({ s, i, active, onHover }: { s: Step; i: number; active: boolean; onHover: (n: number) => void }) {
  const p = node(i);
  const side = p.cos > 0.25 ? "right" : p.cos < -0.25 ? "left" : "center";

  const textPos =
    side === "right"
      ? "left-full top-1/2 ml-3 -translate-y-1/2 items-start text-left"
      : side === "left"
        ? "right-full top-1/2 mr-3 -translate-y-1/2 items-end text-right"
        : "bottom-full left-1/2 mb-3 -translate-x-1/2 items-center text-center";

  return (
    <div
      className="group absolute z-10"
      style={{ left: `${p.x}%`, top: `${p.y}%`, transform: "translate(-50%,-50%)" }}
      onMouseEnter={() => onHover(i)}
      onMouseLeave={() => onHover(-1)}
    >
      {/* pastille */}
      <div
        className={`relative flex h-14 w-14 cursor-default items-center justify-center rounded-full ring-1 ring-black/5 transition-transform duration-300 ${
          active ? "scale-110" : ""
        }`}
        style={{ background: tint(i) }}
      >
        {active && (
          <span className="pointer-events-none absolute -inset-1 rounded-full ring-2 ring-red-500/40 [animation:ping_1.8s_cubic-bezier(0,0,0.2,1)_infinite]" />
        )}
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0a0a0a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          {s.icon}
        </svg>
        <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-[11px] font-bold text-white">
          {s.n}
        </span>
      </div>

      {/* bloc texte, en dehors du cercle */}
      <div className={`pointer-events-none absolute flex w-44 flex-col ${textPos}`}>
        <p className="text-sm font-bold leading-tight text-ink">{s.label}</p>
        <p
          className={`mt-1 text-xs leading-snug text-ink/60 transition-all duration-300 ${
            active ? "max-h-28 opacity-100" : "max-h-0 overflow-hidden opacity-0"
          }`}
        >
          {s.desc}
        </p>
      </div>
    </div>
  );
}

const STEP_ANGLE = 360 / STEPS.length;

/** MOBILE : roue rotative — étape active en haut, les autres floutées autour. */
function CercleMobile() {
  const [rot, setRot] = useState(0);
  const [autoM, setAutoM] = useState(true);
  const drag = useRef<{ x: number; rot: number; on: boolean; moved: boolean }>({
    x: 0,
    rot: 0,
    on: false,
    moved: false,
  });

  const snap = (r: number) => Math.round(r / STEP_ANGLE) * STEP_ANGLE;
  const activeIdx =
    ((Math.round(-rot / STEP_ANGLE) % STEPS.length) + STEPS.length) % STEPS.length;
  const active = STEPS[activeIdx];

  // Rotation auto au départ, jusqu'au premier contact
  useEffect(() => {
    if (!autoM) return;
    const id = setInterval(
      () => setRot((r) => Math.round(r / STEP_ANGLE) * STEP_ANGLE - STEP_ANGLE),
      2500,
    );
    return () => clearInterval(id);
  }, [autoM]);

  const onDown = (e: React.PointerEvent) => {
    setAutoM(false);
    drag.current = { x: e.clientX, rot, on: true, moved: false };
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current.on) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 3) drag.current.moved = true;
    setRot(drag.current.rot + dx * 0.55);
  };
  const onUp = () => {
    if (!drag.current.on) return;
    drag.current.on = false;
    setRot((r) => snap(r));
  };
  const go = (dir: number) => {
    setAutoM(false);
    setRot((r) => snap(r) - dir * STEP_ANGLE);
  };
  const goTo = (i: number) => {
    if (drag.current.moved) return; // ne pas déclencher après un glissement
    setAutoM(false);
    setRot(-STEP_ANGLE * i);
  };

  const Rm = 40; // rayon de la roue (% du conteneur)

  return (
    <div className="lg:hidden">
      <div
        className="relative mx-auto aspect-square w-full max-w-[330px] touch-none select-none"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        {/* cercle guide */}
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
          <circle
            cx="50"
            cy="50"
            r={Rm}
            fill="none"
            stroke="#dc2626"
            strokeOpacity="0.25"
            strokeWidth="0.5"
            strokeDasharray="1.6 1.6"
          />
        </svg>

        {/* texte central (étape active) */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-40 text-center">
            <span className="mx-auto flex h-7 w-7 items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white">
              {active.n}
            </span>
            <p className="mt-2 text-sm font-bold leading-tight text-ink">{active.label}</p>
            <p className="mt-1 text-xs leading-snug text-ink/60">{active.desc}</p>
          </div>
        </div>

        {/* pastilles sur la roue */}
        {STEPS.map((s, i) => {
          const ang = -90 + STEP_ANGLE * i + rot;
          const rad = (ang * Math.PI) / 180;
          const x = 50 + Rm * Math.cos(rad);
          const y = 50 + Rm * Math.sin(rad);
          let d = (((ang + 90) % 360) + 360) % 360;
          if (d > 180) d = 360 - d; // distance au sommet (0 = actif)
          const isActive = d < STEP_ANGLE / 2;
          const f = Math.min(d / 120, 1); // 0 actif → 1 loin
          const opacity = 1 - 0.78 * f;
          const blur = Math.min(d / 22, 5);
          const scale = isActive ? 1.15 : 1 - 0.28 * f;
          return (
            <button
              key={s.n}
              type="button"
              aria-label={`Étape ${s.n} : ${s.label}`}
              onClick={() => goTo(i)}
              className="absolute z-10"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                transform: `translate(-50%,-50%) scale(${scale})`,
                opacity,
                filter: blur ? `blur(${blur}px)` : undefined,
                transition: drag.current.on
                  ? "none"
                  : "transform 0.35s ease, opacity 0.35s ease, filter 0.35s ease",
              }}
            >
              <span
                className={`relative flex h-12 w-12 items-center justify-center rounded-full ring-1 ring-black/5 ${
                  isActive ? "shadow-lg" : ""
                }`}
                style={{ background: tint(i) }}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#0a0a0a"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {s.icon}
                </svg>
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-[9px] font-bold text-white">
                  {s.n}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* contrôles */}
      <div className="mt-4 flex items-center justify-center gap-5">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Étape précédente"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-bone-200 text-ink transition hover:border-ink"
        >
          &#8249;
        </button>
        <span className="text-xs font-semibold uppercase tracking-wider text-ink/50">
          {activeIdx + 1} / {STEPS.length}
        </span>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Étape suivante"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-bone-200 text-ink transition hover:border-ink"
        >
          &#8250;
        </button>
      </div>
      <p className="mt-3 text-center text-[11px] uppercase tracking-[0.18em] text-ink/35">
        Glissez pour tourner
      </p>
    </div>
  );
}

export default function CercleVertueux() {
  const [active, setActive] = useState<number>(0);
  const [auto, setAuto] = useState(true);

  // Surlignage qui tourne tout seul, jusqu'à la première interaction
  useEffect(() => {
    if (!auto) return;
    const id = setInterval(() => setActive((a) => (a + 1) % STEPS.length), 2600);
    return () => clearInterval(id);
  }, [auto]);

  const onHover = (i: number) => {
    if (i < 0) return; // on garde l'étape survolée
    setAuto(false);
    setActive(i);
  };

  return (
    <div className="mt-12">
      {/* DESKTOP : cercle */}
      <div className="relative mx-auto hidden aspect-square w-full max-w-[760px] lg:block">
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
          <circle cx="50" cy="50" r={R} fill="none" stroke="#dc2626" strokeOpacity="0.3" strokeWidth="0.4" strokeDasharray="1.4 1.4">
            <animateTransform attributeName="transform" type="rotate" from="0 50 50" to="360 50 50" dur="60s" repeatCount="indefinite" />
          </circle>
          {/* flèches sens horaire */}
          <polygon points="80.4,48 82.4,50 80.4,52" fill="#dc2626" fillOpacity="0.55" />
          <polygon points="19.6,52 17.6,50 19.6,48" fill="#dc2626" fillOpacity="0.55" />
        </svg>
        {STEPS.map((s, i) => (
          <Pastille key={s.n} s={s} i={i} active={active === i} onHover={onHover} />
        ))}
      </div>

      {/* MOBILE / TABLETTE : roue rotative */}
      <CercleMobile />
    </div>
  );
}
