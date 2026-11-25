import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { Car, Heart, Plant, Sparkle } from "@phosphor-icons/react";
import { siteData } from "../data/siteData";

const spaceHighlights = [
  {
    icon: Plant,
    title: "Área externa arejada",
    detail: "Mesas ao ar livre para tomar café sem pressa com gente nova ou familiar.",
  },
  {
    icon: Heart,
    title: "Pequeno & acolhedor",
    detail: "Atmosfera íntima que privilegia o encontro próximo e o cuidado em cada pedido.",
  },
  {
    icon: Car,
    title: "Comodidade na chegada",
    detail: "Estacionamento no local e recepção simpática das donas, citado pelos clientes.",
  },
];

export function SpaceSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const imgY = useTransform(smooth, [0, 1], [-24, 24]);

  const spacePhoto = siteData.fotos[0];

  return (
    <section
      id="espaco"
      ref={sectionRef}
      className="relative py-24 md:py-32"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14">
        {/* Foto Google Maps 1 em Double-Bezel */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <div className="rounded-[2.25rem] bg-surface/80 p-2 shadow-[0_26px_60px_-34px_rgba(44,36,27,0.3)] ring-1 ring-accent-soft/65 sm:p-2.5">
            <div className="relative aspect-square overflow-hidden rounded-[calc(2.25rem-0.5rem)] bg-surface">
              <motion.img
                style={{ y: imgY }}
                src={spacePhoto.url}
                alt={spacePhoto.alt}
                width={1080}
                height={1080}
                loading="lazy"
                decoding="async"
                className="h-[108%] w-full object-cover"
              />
            </div>
          </div>
        </motion.div>

        {/* Copy editorial + citação real */}
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-surface px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-accent-dark ring-1 ring-accent-soft/60">
              <Sparkle weight="light" className="h-3.5 w-3.5" aria-hidden="true" />
              O Espaço
            </span>

            <h2 className="mt-5 font-display text-3xl font-medium leading-tight text-ink sm:text-4xl lg:text-5xl">
              Um pequeno santuário urbano entre a sala e a varanda.
            </h2>

            {/* Citação literal exigida na Seção 1 */}
            <blockquote className="mt-7 rounded-[1.75rem] bg-surface/75 p-2 ring-1 ring-accent-soft/60">
              <div className="rounded-[calc(1.75rem-0.5rem)] bg-background/85 p-6 shadow-[inset_0_1px_1px_rgba(255,255,255,0.75)]">
                <p className="font-sans text-lg italic leading-relaxed text-ink sm:text-xl">
                  “Um espaço pequeno, mas possível usar a área externa para tomar seu café com gente nova ou familiar.”
                </p>
                <footer className="mt-3 text-xs font-bold uppercase tracking-[0.18em] text-accent-dark">
                  — Bruna Angélica · Avaliação 5 ★ no Google
                </footer>
              </div>
            </blockquote>
          </motion.div>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {spaceHighlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.08 * idx,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="rounded-3xl bg-surface/70 p-4 ring-1 ring-accent-soft/55"
                >
                  <Icon weight="light" className="h-5 w-5 text-accent-dark" aria-hidden="true" />
                  <h3 className="mt-3 font-display text-base font-medium text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                    {item.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
