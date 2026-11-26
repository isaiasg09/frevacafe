import { motion } from "motion/react";
import { ArrowUpRight, Moped, Star } from "@phosphor-icons/react";
import { siteData } from "../data/siteData";
import { WhatsAppButton } from "./CtaButtons";

export function DeliverySection() {
  const deliveryPhoto = siteData.fotos[2];

  return (
    <section id="delivery" className="relative z-10 py-10 md:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Ponte visual em verde botânico oficial da marca sobre o mesmo fundo contínuo */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[2.5rem] bg-sage/25 p-2 shadow-[0_32px_70px_-36px_rgba(74,89,70,0.4)] ring-1 ring-sage/35 sm:p-2.5"
        >
          <div className="grid grid-cols-1 items-center gap-10 rounded-[calc(2.5rem-0.5rem)] bg-[#556351] p-6 text-background shadow-[inset_0_1px_1px_rgba(255,255,255,0.16)] sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-background/12 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-sage-surface ring-1 ring-background/20">
                <Moped weight="light" className="h-3.5 w-3.5" aria-hidden="true" />
                Delivery em Recife
              </div>

              <h2 className="mt-5 font-display text-3xl font-medium leading-tight text-background sm:text-4xl lg:text-[2.75rem]">
                Sua melhor opção de delivery em Recife está aqui no iFood.
              </h2>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-background/85">
                Leve essa experiência nota{" "}
                <span className="inline-flex items-center gap-1 font-bold text-background">
                  {siteData.nota.toFixed(1).replace(".", ",")}
                  <Star weight="fill" className="h-3.5 w-3.5 text-accent-soft" aria-hidden="true" />
                </span>{" "}
                para casa. Peça nossos waffles, croissants de queijo brie e cafés direto pelo iFood ou converse com a equipe no WhatsApp.
              </p>

              <div className="mt-8 flex flex-col items-start gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
                {siteData.ifood && (
                  <a
                    href={siteData.ifood}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex shrink-0 items-center justify-between gap-4 rounded-full bg-background pl-6 pr-2 py-2 text-sm font-bold whitespace-nowrap text-sage-deep shadow-[0_14px_30px_-14px_rgba(24,30,22,0.45)] transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-sage-surface active:scale-[0.98]"
                  >
                    <span>Pedir no iFood</span>
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-sage-deep/10 text-sage-deep transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105"
                    >
                      <ArrowUpRight weight="light" className="h-4 w-4" />
                    </span>
                  </a>
                )}

                <WhatsAppButton label="Pedir pelo WhatsApp" variant="light" />
              </div>
            </div>

            {/* Foto Google Maps 3 */}
            <div className="lg:col-span-6">
              <div className="rounded-[2rem] bg-background/12 p-2 ring-1 ring-background/20">
                <div className="aspect-[1080/1067] overflow-hidden rounded-[calc(2rem-0.5rem)] bg-sage-deep">
                  <img
                    src={deliveryPhoto.url}
                    alt={deliveryPhoto.alt}
                    width={1080}
                    height={1067}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
