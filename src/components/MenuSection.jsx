import { useState } from "react";
import { motion } from "motion/react";
import { Coffee, Cookie, Flame, Snowflake } from "@phosphor-icons/react";
import { featuredMenuGroups, siteData } from "../data/siteData";
import { WhatsAppButton } from "./CtaButtons";

function FluidBeverageCard() {
  const [mode, setMode] = useState("quente");
  const isHot = mode === "quente";
  const drinks = isHot
    ? featuredMenuGroups.bebidas.quentes
    : featuredMenuGroups.bebidas.geladas;

  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-surface/85 p-2 ring-1 ring-accent-soft/70 lg:col-span-5">
      <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[calc(2rem-0.5rem)] bg-ink p-6 text-background shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)] sm:p-7">
        {/* Camada de líquido fluido em Motion (GPU-only: transform + opacity) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 overflow-hidden opacity-85"
        >
          <motion.div
            animate={{
              x: ["-4%", "0%", "-4%"],
              y: isHot ? [0, -5, 0] : [2, -3, 2],
            }}
            transition={{
              duration: isHot ? 5.2 : 6.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -left-[8%] bottom-0 h-36 w-[118%]"
          >
            <svg viewBox="0 0 600 160" preserveAspectRatio="none" className="h-full w-full">
              <path
                d="M0,58 C110,20 210,92 320,52 C430,14 515,80 600,46 L600,160 L0,160 Z"
                fill={isHot ? "#A87F5F" : "#8C6547"}
                fillOpacity="0.42"
              />
            </svg>
          </motion.div>

          <motion.div
            animate={{
              x: ["0%", "-5%", "0%"],
              y: [0, 4, 0],
            }}
            transition={{
              duration: 4.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -left-[8%] bottom-0 h-28 w-[118%]"
          >
            <svg viewBox="0 0 600 140" preserveAspectRatio="none" className="h-full w-full">
              <path
                d="M0,50 C140,86 240,18 370,56 C480,88 545,30 600,48 L600,140 L0,140 Z"
                fill={isHot ? "#D6B49E" : "#A87F5F"}
                fillOpacity="0.28"
              />
            </svg>
          </motion.div>
        </div>

        <div className="relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-accent-soft">
              <Coffee weight="light" className="h-4 w-4" aria-hidden="true" />
              Da Xícara à Garrafa
            </span>

            <div
              role="group"
              aria-label="Temperatura das bebidas"
              className="inline-flex rounded-full bg-background/10 p-1 ring-1 ring-background/15"
            >
              <button
                type="button"
                onClick={() => setMode("quente")}
                aria-pressed={isHot}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold transition-colors duration-200 ${
                  isHot ? "bg-accent text-background" : "text-background/75 hover:text-background"
                }`}
              >
                <Flame weight="light" className="h-3.5 w-3.5" aria-hidden="true" />
                Quentes
              </button>
              <button
                type="button"
                onClick={() => setMode("gelada")}
                aria-pressed={!isHot}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold transition-colors duration-200 ${
                  !isHot ? "bg-accent text-background" : "text-background/75 hover:text-background"
                }`}
              >
                <Snowflake weight="light" className="h-3.5 w-3.5" aria-hidden="true" />
                Gelados
              </button>
            </div>
          </div>

          <h3 className="mt-5 font-display text-2xl font-medium text-background">
            {isHot ? "Cafés leves, Mochas & Lattes" : "Cafés Gelados para o calor do Recife"}
          </h3>

          <ul className="mt-5 space-y-3">
            {drinks.map((drink) => (
              <motion.li
                key={drink.nome}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl bg-background/10 px-4 py-3 ring-1 ring-background/10 backdrop-blur-sm"
              >
                <p className="font-display text-base font-medium text-background">
                  {drink.nome}
                </p>
                <p className="mt-0.5 text-xs text-accent-soft">{drink.nota}</p>
              </motion.li>
            ))}
          </ul>
        </div>

        <p className="relative z-10 mt-8 text-xs italic text-background/80">
          “Pedi um café que estava tão leve tão gostoso, eu poderia tomar dois litros fácil.” — Ana
        </p>
      </div>
    </div>
  );
}

export function MenuSection() {
  const menuPhoto = siteData.fotos[4];

  return (
    <section
      id="menu"
      className="relative bg-surface/55 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Cabeçalho + Foto Google Maps 5 */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-background px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-accent-dark ring-1 ring-accent-soft/70">
              <Cookie weight="light" className="h-3.5 w-3.5" aria-hidden="true" />
              O Menu Destaque
            </span>

            <h2 className="mt-5 font-display text-3xl font-medium leading-tight text-ink sm:text-4xl lg:text-5xl">
              Pratos afetivos feitos na hora, do regional ao clássico de bistrô.
            </h2>

            <blockquote className="mt-6 border-l-2 border-accent pl-5">
              <p className="font-sans text-lg italic leading-relaxed text-ink">
                “Pratos com personalidade que vão do cuscuz com charque até o croissant de queijo brie com geleia de pimenta.”
              </p>
              <footer className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-accent-dark">
                — Bruna Dacal · Avaliação 5 ★ no Google
              </footer>
            </blockquote>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <WhatsAppButton label="Consultar cardápio no WhatsApp" />
              {siteData.ifood && (
                <a
                  href={siteData.ifood}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full px-4 py-2.5 text-sm font-bold text-ink-muted underline decoration-accent-soft underline-offset-4 transition-colors duration-200 hover:text-ink"
                >
                  Ver itens disponíveis no iFood
                </a>
              )}
            </div>
          </motion.div>

          {/* Foto Google Maps 5 (w853-h1080) */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="mx-auto max-w-sm rounded-[2.25rem] bg-background p-2 shadow-[0_28px_60px_-34px_rgba(44,36,27,0.32)] ring-1 ring-accent-soft/70 sm:p-2.5 lg:max-w-none">
              <div className="aspect-[853/1080] overflow-hidden rounded-[calc(2.25rem-0.5rem)] bg-surface">
                <img
                  src={menuPhoto.url}
                  alt={menuPhoto.alt}
                  width={853}
                  height={1080}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bento Assimétrico de Sabores Reais */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Salgados & Brunch (7 colunas) */}
          <div className="rounded-[2rem] bg-background/85 p-2 ring-1 ring-accent-soft/70 lg:col-span-7">
            <div className="h-full rounded-[calc(2rem-0.5rem)] bg-background p-6 shadow-[inset_0_1px_1px_rgba(255,255,255,0.85)] sm:p-7">
              <div className="flex items-baseline justify-between gap-4 border-b border-accent-soft/45 pb-4">
                <h3 className="font-display text-2xl font-medium text-ink">
                  Salgados & Brunch
                </h3>
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink-muted">
                  Favoritos reais
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {featuredMenuGroups.salgados.map((item, idx) => (
                  <motion.article
                    key={item.nome}
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className={`rounded-2xl bg-surface/65 p-4 ring-1 ring-accent-soft/50 ${
                      idx === 0 ? "sm:col-span-2 bg-surface/90" : ""
                    }`}
                  >
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-accent-dark">
                      {item.categoria}
                    </span>
                    <h4 className="mt-1 font-display text-lg font-medium text-ink">
                      {item.nome}
                    </h4>
                    <p className="mt-1.5 text-sm italic text-ink-muted">
                      {item.citacao} — <span className="not-italic font-bold text-ink">{item.autor}</span>
                    </p>
                  </motion.article>
                ))}
              </div>

              {/* Doces Afetivos em destaque horizontal dentro da coluna */}
              <div className="mt-6 border-t border-accent-soft/45 pt-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent-dark">
                  Doces Afetivos
                </p>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {featuredMenuGroups.doces.map((doce) => (
                    <div
                      key={doce.nome}
                      className="rounded-2xl bg-surface/55 px-4 py-3.5 ring-1 ring-accent-soft/50"
                    >
                      <h4 className="font-display text-base font-medium text-ink">
                        {doce.nome}
                      </h4>
                      <p className="mt-1 text-xs italic text-ink-muted">
                        {doce.citacao} · {doce.autor}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bebidas com animação de líquido fluido (5 colunas) */}
          <FluidBeverageCard />
        </div>
      </div>
    </section>
  );
}
