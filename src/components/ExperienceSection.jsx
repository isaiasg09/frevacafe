import { motion } from "motion/react";
import { Star } from "@phosphor-icons/react";
import { siteData } from "../data/siteData";

function RatingStars({ rating }) {
  return (
    <div
      className="inline-flex items-center gap-0.5"
      aria-label={`Nota ${rating} de 5 estrelas`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          weight={star <= rating ? "fill" : "regular"}
          className={`h-4 w-4 ${star <= rating ? "text-accent" : "text-accent-soft"}`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export function ExperienceSection() {
  const experiencePhoto = siteData.fotos[3];

  return (
    <section
      id="experiencia"
      className="relative z-10 border-t border-sage/20 pt-20 pb-12 md:pt-24 md:pb-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-sage" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-sage-deep">
                03 · A Experiência
              </span>
            </div>

            <h2 className="mt-4 font-display text-3xl font-medium leading-tight text-ink sm:text-4xl lg:text-5xl">
              Quem entra pelo café fica pelo cuidado.
            </h2>

            <blockquote className="mt-6 border-l-2 border-sage pl-5">
              <p className="font-sans text-lg italic leading-relaxed text-ink">
                “Ótimo local para um cafezinho/brunch na zona norte. O atendimento é rápido e gentil.”
              </p>
              <footer className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-sage-deep">
                — Bruna Angélica
              </footer>
            </blockquote>

            {/* Selo de reputação real com verde botânico da marca */}
            <div className="mt-7 inline-flex items-center gap-5 rounded-[1.75rem] bg-sage-surface/65 p-2 pr-6 ring-1 ring-sage/30">
              <div className="flex h-16 w-16 flex-col items-center justify-center rounded-[calc(1.75rem-0.5rem)] bg-sage-deep text-background">
                <span className="font-display text-2xl leading-none">
                  {siteData.nota.toFixed(1).replace(".", ",")}
                </span>
                <span className="mt-0.5 text-[9px] uppercase tracking-[0.16em] text-sage-surface">
                  de 5
                </span>
              </div>
              <div>
                <RatingStars rating={5} />
                <p className="mt-1 text-sm font-bold text-ink">
                  {siteData.total_avaliacoes} avaliações reais no Google
                </p>
                <p className="text-xs text-ink-muted">
                  Depoimentos sem edição, direto dos clientes da casa
                </p>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="rounded-[2.25rem] bg-surface/80 p-2 shadow-[0_24px_56px_-34px_rgba(44,36,27,0.28)] ring-1 ring-sage/25 sm:p-2.5">
              <div className="aspect-square overflow-hidden rounded-[calc(2.25rem-0.5rem)] bg-surface">
                <img
                  src={experiencePhoto.url}
                  alt={experiencePhoto.alt}
                  width={1080}
                  height={1080}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Avaliações reais: deslizam suavemente da esquerda para a direita com sombra expansiva */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {siteData.avaliacoes.map((review, index) => (
            <motion.article
              key={review.autor}
              initial={{
                opacity: 0,
                x: -28,
                boxShadow: "0 4px 12px -8px rgba(44, 36, 27, 0.08)",
              }}
              whileInView={{
                opacity: 1,
                x: 0,
                boxShadow: "0 22px 48px -28px rgba(44, 36, 27, 0.2)",
              }}
              whileHover={{
                y: -3,
                boxShadow: "0 28px 60px -26px rgba(116, 131, 112, 0.28)",
              }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.58,
                delay: index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`rounded-[2rem] bg-surface/75 p-2 ring-1 ring-sage/25 ${
                index === siteData.avaliacoes.length - 1 ? "md:col-span-2" : ""
              }`}
            >
              <div className="flex h-full flex-col justify-between rounded-[calc(2rem-0.5rem)] bg-background p-6 shadow-[inset_0_1px_1px_rgba(255,255,255,0.85)]">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <RatingStars rating={review.nota} />
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-sage-deep">
                      Google Maps
                    </span>
                  </div>
                  <p className="mt-4 font-sans text-base italic leading-relaxed text-ink">
                    “{review.texto}”
                  </p>
                </div>

                <footer className="mt-5 flex items-center justify-between border-t border-sage/20 pt-3">
                  <cite className="not-italic text-sm font-bold text-ink">
                    {review.autor}
                  </cite>
                  <span className="text-xs font-bold text-sage-deep">
                    {review.nota},0 ★
                  </span>
                </footer>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
