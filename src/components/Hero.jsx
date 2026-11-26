import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { Clock, MapPin, Plant, Star } from "@phosphor-icons/react";
import { getRecifeStatus, siteData } from "../data/siteData";
import { MapsRippleButton, WhatsAppButton } from "./CtaButtons";

export function Hero() {
  const heroRef = useRef(null);
  const status = getRecifeStatus();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 26,
    mass: 0.4,
  });

  // Parallax 2.5D sutil mantendo presença visual da foto sem deixar vazio branco
  const photoY = useTransform(smoothProgress, [0, 1], [0, 32]);
  const photoOpacity = useTransform(smoothProgress, [0, 0.85, 1], [1, 0.92, 0.65]);
  const copyY = useTransform(smoothProgress, [0, 1], [0, -16]);

  const headlineLines = ["Menos espaço,", "mais sabor."];
  const heroPhoto = siteData.fotos[1];

  return (
    <section
      id="inicio"
      ref={heroRef}
      className="relative z-10 overflow-hidden pt-24 pb-8 md:pt-28 md:pb-12"
    >
      {/* Brilho botânico suave da manhã na Zona Norte */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[26rem] w-[26rem] rounded-full bg-sage-surface/55 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-10">
          {/* Coluna Editorial Esquerda */}
          <motion.div
            style={{ y: copyY }}
            className="order-2 flex flex-col items-start lg:order-1 lg:col-span-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex flex-wrap items-center gap-2 rounded-full bg-sage-surface/75 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-sage-deep ring-1 ring-sage/30"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin weight="fill" className="h-3.5 w-3.5 text-sage-deep" aria-hidden="true" />
                Encruzilhada · {siteData.cidade}
              </span>
            </motion.div>

            <h1 className="mt-5 font-display text-5xl font-medium leading-[1.06] tracking-tight text-ink sm:text-6xl lg:text-[4.35rem]">
              {headlineLines.map((line, index) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <motion.span
                    initial={{ y: "105%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: 0.68,
                      delay: 0.08 + index * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`block ${index === 1 ? "italic text-sage-deep" : ""}`}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg"
            >
              Um café acolhedor na Encruzilhada onde waffles de charque, croissants perfeitos e o melhor atendimento transformam um cafezinho em uma experiência afetiva.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center"
            >
              <WhatsAppButton label="Pedir pelo WhatsApp" />
              <MapsRippleButton label="Visitar nossa página no Google Maps" />
            </motion.div>
          </motion.div>

          {/* Coluna Visual Direita: Foto Google Maps 2 limpa, sem 3D/fumaça sobre a legenda */}
          <div className="relative order-1 lg:order-2 lg:col-span-6">
            <motion.div
              style={{ y: photoY, opacity: photoOpacity }}
              className="relative mx-auto max-w-lg lg:max-w-none"
            >
              <motion.div
                initial={{ opacity: 0, y: 34, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-[2.25rem] bg-surface/80 p-2 shadow-[0_28px_64px_-34px_rgba(44,36,27,0.28)] ring-1 ring-sage/30 sm:p-2.5"
              >
                <div className="relative aspect-[1080/1067] w-full overflow-hidden rounded-[calc(2.25rem-0.5rem)] bg-gradient-to-b from-[#DFDBD0] to-surface">
                  <motion.img
                    src={heroPhoto.url}
                    alt={heroPhoto.alt}
                    width={1080}
                    height={1067}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    initial={{ y: 28, scale: 1.04, opacity: 0.2 }}
                    animate={{ y: 0, scale: 1, opacity: 1 }}
                    transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full object-cover"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink/55 via-ink/15 to-transparent"
                  />

                  <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-3">
                    <div className="inline-flex items-center gap-3 rounded-2xl bg-background/92 px-4 py-2.5 text-ink shadow-sm ring-1 ring-sage/30 backdrop-blur-md">
                      <span
                        aria-hidden="true"
                        className="h-2.5 w-2.5 shrink-0 rounded-full bg-sage"
                      />
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-sage-deep">
                          Refúgio Urbano
                        </p>
                        <p className="font-display text-sm italic text-ink">
                          Interno acolhedor & varanda externa
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Faixa editorial de continuidade — conecta o Hero direto à Seção 1 sem espaço morto */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 grid grid-cols-1 gap-3 border-y border-sage/25 py-4 sm:grid-cols-3 sm:gap-6"
        >
          <a
            href="#experiencia"
            className="flex items-center gap-3 text-sm text-ink transition-colors duration-200 hover:text-sage-deep"
          >
            <Star weight="fill" className="h-4 w-4 shrink-0 text-sage-deep" aria-hidden="true" />
            <span>
              <strong>{siteData.nota.toFixed(1).replace(".", ",")} estrelas</strong> ·{" "}
              {siteData.total_avaliacoes} avaliações reais
            </span>
          </a>

          <a
            href="#espaco"
            className="flex items-center gap-3 text-sm text-ink transition-colors duration-200 hover:text-sage-deep"
          >
            <Plant weight="light" className="h-4 w-4 shrink-0 text-sage-deep" aria-hidden="true" />
            <span>Área externa arejada & estacionamento</span>
          </a>

          <a
            href="#horarios"
            className="flex items-center gap-3 text-sm text-ink transition-colors duration-200 hover:text-sage-deep"
          >
            <Clock weight="light" className="h-4 w-4 shrink-0 text-sage-deep" aria-hidden="true" />
            <span className="font-medium text-sage-deep">{status.label}</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
