import { useEffect, useRef, useState } from "react";
import { ChatCircleDots, MapPin } from "@phosphor-icons/react";
import { siteData } from "../data/siteData";

export function WhatsAppButton({
  label = "Pedir pelo WhatsApp",
  className = "",
  variant = "primary",
}) {
  const isPrimary = variant === "primary";
  const isLight = variant === "light";

  return (
    <a
      href={siteData.link_whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className={`whatsapp-cta group relative inline-flex shrink-0 items-center justify-between gap-3.5 overflow-hidden rounded-full pl-5 pr-2 py-2 text-sm font-bold whitespace-nowrap tracking-wide transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] ${
        isPrimary
          ? "bg-sage-deep text-background shadow-[0_12px_28px_-14px_rgba(74,89,70,0.55)] ring-1 ring-sage-deep/20"
          : isLight
            ? "bg-background/15 text-background ring-1 ring-background/35 hover:bg-background/20"
            : "bg-surface text-ink ring-1 ring-accent-soft/80"
      } ${className}`}
    >
      {/* Camada GPU-only que preenche com terracota (#A87F5F) no hover */}
      <span
        aria-hidden="true"
        className="whatsapp-fill pointer-events-none absolute inset-0 -translate-x-full rounded-full bg-accent transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
      />

      <span
        className={`relative z-10 transition-colors duration-300 ${
          isPrimary || isLight ? "text-background" : "text-ink group-hover:text-background"
        }`}
      >
        {label}
      </span>

      <span
        aria-hidden="true"
        className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105 ${
          isPrimary || isLight
            ? "bg-background/18 text-background"
            : "bg-ink/10 text-ink group-hover:bg-background/20 group-hover:text-background"
        }`}
      >
        <ChatCircleDots weight="light" className="whatsapp-bubble h-5 w-5" />
      </span>
    </a>
  );
}

export function MapsRippleButton({
  label = "Visitar nossa página no Google Maps",
  className = "",
}) {
  const [ripple, setRipple] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleClick = (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      return;
    }

    event.preventDefault();
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX ? event.clientX - rect.left : rect.width / 2;
    const y = event.clientY ? event.clientY - rect.top : rect.height / 2;
    const size = Math.max(rect.width, rect.height);

    setRipple({ id: Date.now(), x, y, size });

    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setRipple(null);
      window.open(siteData.link_google_maps, "_blank", "noopener,noreferrer");
    }, 240);
  };

  return (
    <a
      href={siteData.link_google_maps}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className={`group relative inline-flex shrink-0 items-center justify-between gap-3 overflow-hidden rounded-full bg-surface/90 pl-5 pr-2 py-2 text-sm font-medium whitespace-nowrap text-ink ring-1 ring-sage/30 transition-[transform,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-sage-surface/75 hover:shadow-[0_10px_28px_-16px_rgba(74,89,70,0.35)] active:scale-[0.98] ${className}`}
    >
      {ripple && (
        <span
          key={ripple.id}
          aria-hidden="true"
          style={{
            left: ripple.x - ripple.size / 2,
            top: ripple.y - ripple.size / 2,
            width: ripple.size,
            height: ripple.size,
          }}
          className="animate-ripple-expand pointer-events-none absolute rounded-full bg-sage/35"
        />
      )}

      <span className="relative z-10">{label}</span>

      <span
        aria-hidden="true"
        className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-background/90 text-sage-deep ring-1 ring-sage/25 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105"
      >
        <MapPin weight="light" className="h-4 w-4" />
      </span>
    </a>
  );
}
