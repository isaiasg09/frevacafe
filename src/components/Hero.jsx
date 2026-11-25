import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { Coffee, MapPin, Star } from "@phosphor-icons/react";
import { siteData } from "../data/siteData";
import { MapsRippleButton, WhatsAppButton } from "./CtaButtons";
import { SteamOverlay } from "./SteamOverlay";

const CoffeeScene3D = lazy(() => import("./CoffeeScene3D"));

function StaticCoffeeFallback() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full flex-col items-center justify-center rounded-full bg-surface/90 text-accent-dark"
    >
      <Coffee weight="light" className="h-9 w-9" />
      <span className="mt-1 font-display text-[10px] tracking-[0.18em] uppercase text-ink-muted">
        Recife
      </span>
    </div>
  );
}

export function Hero() {
  const heroRef = useRef(null);
  const [enable3D, setEnable3D] = useState(false);

  useEffect(() => {
    const checkCapability = () => {
      const isDesktop = window.innerWidth >= 768;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const saveData = Boolean(navigator.connection?.saveData);
      const lowCores = typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency <= 2;

      setEnable3D(isDesktop && !reduced && !saveData && !lowCores);
    };

    checkCapability();
    window.addEventListener("resize", checkCapability, { passive: true });
    return () => window.removeEventListener("resize", checkCapability);
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.4,
  });

  // Parallax 2.5D em camadas + desvanecimento lento da foto do Hero em direção ao menu
  const photoY = useTransform(smoothProgress, [0, 1], [0, 56]);
  const photoOpacity = useTransform(smoothProgress, [0, 0.78, 1], [1, 0.84, 0.35]);
  const copyY = useTransform(smoothProgress, [0, 1], [0, -28]);

  const headlineLines = ["Menos espaço,", "mais sabor."];
  const heroPhoto = siteData.fotos[1];

  return (
    <section
      id="inicio"
      ref={heroRef}
      className="relative min-h-[100dvh] overflow-hidden bg-gradient-to-b from-[#EAE6DD]/85 via-background to-background pt-28 pb-20 md:pt-36 md:pb-28"
    >
      {/* Brilho matinal sutil da Zona Norte */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[32rem] w-[32rem] rounded-full bg-accent-soft/25 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Coluna Editorial Esquerda */}
        <motion.div
          style={{ y: copyY }}
          className="order-2 flex flex-col items-start lg:order-1 lg:col-span-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex flex-wrap items-center gap-2 rounded-full bg-surface/90 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-ink-muted ring-1 ring-accent-soft/65"
          >
            <span className="inline-flex items-center gap-1 text-ink">
              <MapPin weight="fill" className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              Encruzilhada · {siteData.cidade}
            </span>
            <span aria-hidden="true" className="text-accent-soft">•</span>
            <span className="inline-flex items-center gap-1 text-ink">
              <Star weight="fill" className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              {siteData.nota.toFixed(1).replace(".", ",")} ({siteData.total_avaliacoes} avaliações)
            </span>
          </motion.div>

          <h1 className="mt-7 font-display text-5xl font-medium leading-[1.03] tracking-tight text-ink sm:text-6xl lg:text-[4.5rem]">
            {headlineLines.map((line, index) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: "105%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.72,
                    delay: 0.1 + index * 0.11,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`block ${index === 1 ? "italic text-accent-dark" : ""}`}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg"
          >
            Um café acolhedor na Encruzilhada onde waffles de charque, croissants perfeitos e o melhor atendimento transformam um cafezinho em uma experiência afetiva.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex w-full flex-col items-stretch gap-3.5 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center"
          >
            <WhatsAppButton label="Pedir pelo WhatsApp" />
            <MapsRippleButton label="Visitar nossa página no Google Maps" />
          </motion.div>

          {/* Nota de rodapé editorial com endereço real */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.56 }}
            className="mt-8 text-xs tracking-wide text-ink-muted"
          >
            {siteData.endereco}
          </motion.p>
        </motion.div>

        {/* Coluna Visual Direita: Foto Google Maps 2 com Reveal Vertical + Vapor + Medalhão 3D */}
        <div className="relative order-1 lg:order-2 lg:col-span-6">
          <motion.div
            style={{ y: photoY, opacity: photoOpacity }}
            className="relative mx-auto max-w-lg lg:max-w-none"
          >
            {/* Double-Bezel Outer Shell */}
            <motion.div
              initial={{ opacity: 0, y: 42, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-[2.25rem] bg-surface/75 p-2 shadow-[0_32px_70px_-34px_rgba(44,36,27,0.35)] ring-1 ring-accent-soft/70 sm:p-2.5"
            >
              {/* Double-Bezel Inner Core */}
              <div className="relative aspect-[1080/1067] w-full overflow-hidden rounded-[calc(2.25rem-0.5rem)] bg-gradient-to-b from-[#DFDBD0] to-surface">
                <motion.img
                  src={heroPhoto.url}
                  alt={heroPhoto.alt}
                  width={1080}
                  height={1067}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  initial={{ y: 36, scale: 1.06, opacity: 0.15 }}
                  animate={{ y: 0, scale: 1, opacity: 1 }}
                  transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full object-cover"
                />

                {/* Gradiente inferior suave para legibilidade do selo */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-ink/50 via-ink/15 to-transparent"
                />

                {/* Vapor orgânico contínuo sobre a foto principal */}
                <SteamOverlay />

                <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-3">
                  <div className="rounded-2xl bg-background/90 px-4 py-2.5 text-ink shadow-sm ring-1 ring-accent-soft/60 backdrop-blur-md">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent-dark">
                      Refúgio Urbano
                    </p>
                    <p className="font-display text-sm italic">
                      Interno acolhedor & varanda externa
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Medalhão 3D flutuante (lazy-loaded em desktop, fallback estático em mobile/low-power) */}
            <div className="absolute -bottom-6 -left-3 hidden h-32 w-32 rounded-full bg-background/90 p-1.5 shadow-[0_20px_42px_-18px_rgba(44,36,27,0.38)] ring-1 ring-accent-soft/75 backdrop-blur-md md:block lg:-left-8">
              <div className="h-full w-full overflow-hidden rounded-full bg-gradient-to-br from-surface to-background shadow-[inset_0_1px_1px_rgba(255,255,255,0.75)]">
                {enable3D ? (
                  <Suspense fallback={<StaticCoffeeFallback />}>
                    <CoffeeScene3D fallback={<StaticCoffeeFallback />} />
                  </Suspense>
                ) : (
                  <StaticCoffeeFallback />
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
