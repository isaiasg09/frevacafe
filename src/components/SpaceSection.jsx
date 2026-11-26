import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { Car, Heart, Plant } from "@phosphor-icons/react";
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
  const imgY = useTransform(smooth, [0, 1], [-18, 18]);

  const spacePhoto = siteData.fotos[0];

  return (
    <section
      id="espaco"
      ref={sectionRef}
      className="relative z-10 pt-10 pb-20 md:pt-14 md:pb-24"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        {/* Foto Google Maps 1 em Double-Bezel */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <div className="rounded-[2.25rem] bg-surface/80 p-2 shadow-[0_24px_56px_-34px_rgba(44,36,27,0.28)] ring-1 ring-sage/25 sm:p-2.5">
            <div className="relative aspect-square overflow-hidden rounded-[calc(2.25rem-0.5rem)] bg-surface">
              <motion.img
                style={{ y: imgY }}
                src={spacePhoto.url}
                alt={spacePhoto.alt}
                width={1080}
                height={1080}
                loading="lazy"
                decoding="async"
                className="h-[106%] w-full object-cover"
              />
            </div>
          </div>
        </motion.div>

        {/* Copy editorial + citação real */}
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-sage" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-sage-deep">
                01 · O Espaço
              </span>
            </div>

            <h2 className="mt-4 font-display text-3xl font-medium leading-tight text-ink sm:text-4xl lg:text-5xl">
              Um pequeno santuário urbano entre a sala e a varanda.
            </h2>

            {/* Citação literal exigida na Seção 1 */}
            <blockquote className="mt-6 rounded-[1.75rem] bg-sage-surface/55 p-2 ring-1 ring-sage/25">
              <div className="rounded-[calc(1.75rem-0.5rem)] border-l-2 border-sage bg-background/90 p-5 sm:p-6">
                <p className="font-sans text-lg italic leading-relaxed text-ink sm:text-xl">
                  “Um espaço pequeno, mas possível usar a área externa para tomar seu café com gente nova ou familiar.”
                </p>
                <footer className="mt-3 text-xs font-bold uppercase tracking-[0.18em] text-sage-deep">
                  — Bruna Angélica · Avaliação 5 ★ no Google
                </footer>
              </div>
            </blockquote>
          </motion.div>

          <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            {spaceHighlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.06 * idx,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="rounded-3xl bg-surface/65 p-4 ring-1 ring-sage/20"
                >
                  <Icon weight="light" className="h-5 w-5 text-sage-deep" aria-hidden="true" />
                  <h3 className="mt-2.5 font-display text-base font-medium text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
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
