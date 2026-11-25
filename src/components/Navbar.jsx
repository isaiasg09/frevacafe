import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Star } from "@phosphor-icons/react";
import { siteData } from "../data/siteData";
import { BrandMark } from "./BrandMark";

const navLinks = [
  { href: "#espaco", label: "O Espaço" },
  { href: "#menu", label: "Menu" },
  { href: "#experiencia", label: "Experiência" },
  { href: "#delivery", label: "Delivery" },
  { href: "#horarios", label: "Horários" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleButtonRef = useRef(null);
  const firstMobileLinkRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const frame = window.requestAnimationFrame(() => {
      firstMobileLinkRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    window.requestAnimationFrame(() => {
      toggleButtonRef.current?.focus();
    });
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex justify-center px-4 pt-4 sm:pt-6">
        <nav
          aria-label="Navegação principal"
          className="pointer-events-auto flex w-full max-w-5xl items-center justify-between gap-4 rounded-full bg-background/85 px-3 py-2 shadow-[0_14px_38px_-22px_rgba(44,36,27,0.35)] ring-1 ring-accent-soft/60 backdrop-blur-xl"
        >
          <a
            href="#inicio"
            aria-label="Freva Café — Voltar ao início"
            className="rounded-full pl-1 pr-2 py-0.5 transition-opacity duration-200 hover:opacity-85"
          >
            <BrandMark compact />
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-full px-3.5 py-2 text-sm text-ink-muted transition-colors duration-200 hover:bg-surface/80 hover:text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="#experiencia"
              aria-label={`Nota ${siteData.nota} de 5 com ${siteData.total_avaliacoes} avaliações`}
              className="hidden items-center gap-1.5 rounded-full bg-surface/90 px-3 py-1.5 text-xs font-bold text-ink ring-1 ring-accent-soft/60 sm:inline-flex"
            >
              <Star weight="fill" className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>{siteData.nota.toFixed(1).replace(".", ",")}</span>
              <span className="font-normal text-ink-muted">
                ({siteData.total_avaliacoes})
              </span>
            </a>

            <a
              href={siteData.link_whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full bg-ink px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-background transition-colors duration-200 hover:bg-accent-dark sm:inline-flex"
            >
              <span>WhatsApp</span>
              <ArrowUpRight weight="light" className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              ref={toggleButtonRef}
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-overlay"
              aria-label={menuOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-surface text-ink ring-1 ring-accent-soft/70 transition-colors duration-200 hover:bg-accent-soft/30 md:hidden"
            >
              <span className="sr-only">{menuOpen ? "Fechar menu" : "Abrir menu"}</span>
              <span
                aria-hidden="true"
                className={`absolute h-0.5 w-4 rounded-full bg-ink transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  menuOpen ? "translate-y-0 rotate-45" : "-translate-y-1.5"
                }`}
              />
              <span
                aria-hidden="true"
                className={`absolute h-0.5 w-4 rounded-full bg-ink transition-opacity duration-200 ${
                  menuOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                aria-hidden="true"
                className={`absolute h-0.5 w-4 rounded-full bg-ink transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  menuOpen ? "translate-y-0 -rotate-45" : "translate-y-1.5"
                }`}
              />
            </button>
          </div>
        </nav>
      </header>

      {/* Overlay Mobile com Staggered Mask Reveal */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
            className="fixed inset-0 z-25 flex flex-col justify-between bg-background/95 px-6 pt-28 pb-10 backdrop-blur-2xl md:hidden"
          >
            <nav aria-label="Links do menu mobile">
              <ul className="space-y-2">
                {navLinks.map((item, idx) => (
                  <li key={item.href} className="overflow-hidden">
                    <motion.a
                      ref={idx === 0 ? firstMobileLinkRef : undefined}
                      href={item.href}
                      onClick={closeMenu}
                      initial={{ opacity: 0, y: 28 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 16 }}
                      transition={{
                        duration: 0.38,
                        delay: 0.05 + idx * 0.05,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="block rounded-2xl px-3 py-3 font-display text-3xl text-ink transition-colors duration-200 hover:bg-surface/80"
                    >
                      {item.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-[1.75rem] bg-surface p-5 ring-1 ring-accent-soft/60"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-ink-muted">
                Encruzilhada · Recife
              </p>
              <p className="mt-1 text-sm text-ink">{siteData.endereco}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={siteData.link_whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-background"
                >
                  <span>Pedir pelo WhatsApp</span>
                  <ArrowUpRight weight="light" className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={siteData.link_google_maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  className="inline-flex items-center gap-2 rounded-full bg-background px-4 py-2.5 text-sm font-medium text-ink ring-1 ring-accent-soft"
                >
                  <span>Google Maps</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
