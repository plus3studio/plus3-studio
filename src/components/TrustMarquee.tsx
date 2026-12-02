"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

type Logo = { src: string; alt: string; href: string; cls?: string };

/** Bandeau de logos défilant (mobile) : auto-défilement, pause au toucher
 *  avec défilement manuel possible, reprise après inactivité. */
export default function TrustMarquee({ logos }: { logos: Logo[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const resumeTimer = useRef<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const SPEED = 0.6; // px par frame
    let pos = el.scrollLeft; // accumulateur flottant (scrollLeft est arrondi par le navigateur)

    const step = () => {
      if (!paused.current) {
        pos += SPEED;
        const half = el.scrollWidth / 2;
        if (half > 0 && pos >= half) pos -= half;
        el.scrollLeft = pos;
      } else {
        pos = el.scrollLeft; // resynchronise si l'utilisateur fait défiler
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);

    const pause = () => {
      paused.current = true;
      if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    };
    const scheduleResume = () => {
      if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
      resumeTimer.current = window.setTimeout(() => {
        paused.current = false;
      }, 2500);
    };

    el.addEventListener("pointerdown", pause, { passive: true });
    el.addEventListener("pointerup", scheduleResume, { passive: true });
    el.addEventListener("pointercancel", scheduleResume, { passive: true });
    el.addEventListener("touchstart", pause, { passive: true });
    el.addEventListener("touchend", scheduleResume, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointerdown", pause);
      el.removeEventListener("pointerup", scheduleResume);
      el.removeEventListener("pointercancel", scheduleResume);
      el.removeEventListener("touchstart", pause);
      el.removeEventListener("touchend", scheduleResume);
      if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    };
  }, []);

  // Dupliqué pour une boucle sans couture
  const items = [...logos, ...logos];

  return (
    <div
      ref={ref}
      className="no-scrollbar mt-9 -mx-5 flex items-center gap-x-10 overflow-x-auto px-5 md:hidden"
      style={{
        WebkitOverflowScrolling: "touch",
        maskImage:
          "linear-gradient(to right, transparent, #000 7%, #000 93%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, #000 7%, #000 93%, transparent)",
      }}
    >
      {items.map((l, i) => (
        <Link
          key={i}
          href={l.href}
          aria-label={i < logos.length ? l.alt : undefined}
          aria-hidden={i >= logos.length}
          tabIndex={i >= logos.length ? -1 : undefined}
          className="shrink-0"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={l.src}
            alt={i < logos.length ? l.alt : ""}
            className={`${l.cls ? l.cls.split(" ")[0] : "h-9"} w-auto max-w-none opacity-75`}
          />
        </Link>
      ))}
    </div>
  );
}
