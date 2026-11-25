import { motion } from "motion/react";
import { ArrowUpRight, BagSimple, Moped } from "@phosphor-icons/react";
import { siteData } from "../data/siteData";
import { WhatsAppButton } from "./CtaButtons";

export function DeliverySection() {
  const deliveryPhoto = siteData.fotos[2];

  return (
    <section
      id="delivery"
      className="relative bg-surface/65 py-24 md:py-32"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-background px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-accent-dark ring-1 ring-accent-soft/70">
            <Moped weight="light" className="h-3.5 w-3.5" aria-hidden="true" />
            Delivery em Recife
          </span>

          <h2 className="mt-5 font-display text-3xl font-medium leading-tight text-ink sm:text-4xl lg:text-5xl">
            Sua melhor opção de delivery em Recife está aqui no iFood.
          </h2>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Quer saborear nossos waffles, croissants de queijo brie ou aquele cafezinho leve sem sair de casa? Peça diretamente pelos nossos canais oficiais de entrega ou fale com a gente no WhatsApp.
          </p>

          <div className="mt-8 flex flex-col items-start gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
            {siteData.ifood && (
              <a
                href={siteData.ifood}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-between gap-4 rounded-full bg-accent-dark pl-6 pr-2 py-2 text-sm font-bold text-background shadow-[0_14px_30px_-14px_rgba(140,101,71,0.55)] transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-accent active:scale-[0.98]"
              >
                <span>Pedir no iFood</span>
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-background/15 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105"
                >
                  <ArrowUpRight weight="light" className="h-4 w-4" />
                </span>
              </a>
            )}

            {siteData.anota_ai && (
              <a
                href={siteData.anota_ai}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-between gap-3 rounded-full bg-background pl-5 pr-2 py-2 text-sm font-bold text-ink ring-1 ring-accent-soft/80 transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-surface active:scale-[0.98]"
              >
                <span>Pedir no Anota AI</span>
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-surface text-accent-dark transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  <BagSimple weight="light" className="h-4 w-4" />
                </span>
              </a>
            )}

            <WhatsAppButton label="Pedir pelo WhatsApp" variant="secondary" />
          </div>
        </motion.div>

        {/* Foto Google Maps 3 */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <div className="rounded-[2.25rem] bg-background p-2 shadow-[0_28px_60px_-34px_rgba(44,36,27,0.3)] ring-1 ring-accent-soft/70 sm:p-2.5">
            <div className="aspect-[1080/1067] overflow-hidden rounded-[calc(2.25rem-0.5rem)] bg-surface">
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
        </motion.div>
      </div>
    </section>
  );
}
