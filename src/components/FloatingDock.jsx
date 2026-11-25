import { motion } from "motion/react";
import { InstagramLogo, MapPin, Moped, WhatsappLogo } from "@phosphor-icons/react";
import { siteData } from "../data/siteData";

export function FloatingDock() {
  return (
    <motion.aside
      aria-label="Atalhos rápidos de contato e redes"
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="fixed right-4 bottom-4 z-30 flex items-center gap-2 rounded-full bg-background/90 p-1.5 shadow-[0_18px_40px_-14px_rgba(44,36,27,0.45)] ring-1 ring-accent-soft/75 backdrop-blur-xl lg:right-6 lg:bottom-8 lg:flex-col lg:p-2"
    >
      {siteData.instagram && (
        <a
          href={siteData.instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram do Freva Café"
          title="Instagram"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-surface/85 text-ink transition-[transform,background-color] duration-200 hover:scale-105 hover:bg-surface"
        >
          <InstagramLogo weight="light" className="h-5 w-5" aria-hidden="true" />
        </a>
      )}

      {siteData.ifood && (
        <a
          href={siteData.ifood}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Pedir no iFood"
          title="iFood"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-surface/85 text-ink transition-[transform,background-color] duration-200 hover:scale-105 hover:bg-surface"
        >
          <Moped weight="light" className="h-5 w-5" aria-hidden="true" />
        </a>
      )}

      <a
        href={siteData.link_google_maps}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Abrir localização no Google Maps"
        title="Google Maps"
        className="flex h-10 w-10 items-center justify-center rounded-full bg-surface/85 text-ink transition-[transform,background-color] duration-200 hover:scale-105 hover:bg-surface"
      >
        <MapPin weight="light" className="h-5 w-5" aria-hidden="true" />
      </a>

      <a
        href={siteData.link_whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Pedir pelo WhatsApp"
        title="Pedir pelo WhatsApp"
        className="relative flex h-11 w-11 items-center justify-center rounded-full bg-accent-dark text-background shadow-md transition-[transform,background-color] duration-200 hover:scale-105 hover:bg-accent"
      >
        <WhatsappLogo weight="regular" className="h-5 w-5" aria-hidden="true" />
      </a>
    </motion.aside>
  );
}
