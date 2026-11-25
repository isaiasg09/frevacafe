import { useState } from "react";
import { motion } from "motion/react";
import { Clock, MapPin, Phone } from "@phosphor-icons/react";
import { getRecifeStatus, scheduleRows, siteData } from "../data/siteData";
import { MapsRippleButton, WhatsAppButton } from "./CtaButtons";

export function LocationHoursSection() {
  const status = getRecifeStatus();
  const [selectedDay, setSelectedDay] = useState(status.dayIndex);
  const locationPhoto = siteData.fotos[5];

  return (
    <section id="horarios" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Coluna Esquerda: Horários claros (resposta direta à dúvida de Recife Crítico) */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-surface px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-accent-dark ring-1 ring-accent-soft/70">
                <Clock weight="light" className="h-3.5 w-3.5" aria-hidden="true" />
                Localização e Horários
              </span>

              <span
                className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold ring-1 ${
                  status.isOpen
                    ? "bg-emerald-950/10 text-emerald-900 ring-emerald-800/25"
                    : "bg-accent/15 text-ink ring-accent/35"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 rounded-full ${
                    status.isOpen ? "bg-emerald-700" : "bg-accent-dark"
                  }`}
                />
                {status.label}
              </span>
            </div>

            <h2 className="mt-5 font-display text-3xl font-medium leading-tight text-ink sm:text-4xl lg:text-5xl">
              Quando passar por aqui na Encruzilhada.
            </h2>

            <p className="mt-4 rounded-2xl bg-surface/85 px-5 py-4 font-display text-lg text-ink ring-1 ring-accent-soft/65 sm:text-xl">
              Terça a Sexta: <strong className="font-semibold">12h às 20h</strong> | Sábado e Domingo:{" "}
              <strong className="font-semibold">08h às 20h</strong>.
            </p>

            {/* Cartões de horário: no mobile/scroll e no toque, o dia ativo expande levemente */}
            <ul className="mt-7 space-y-2.5" aria-label="Horário semanal de funcionamento">
              {scheduleRows.map((row) => {
                const isToday = row.dayIndex === status.dayIndex;
                const isFocused = row.dayIndex === selectedDay;

                return (
                  <motion.li
                    key={row.day}
                    initial={{ scale: 1 }}
                    whileInView={isToday ? { scale: 1.02 } : { scale: 1 }}
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 1.02 }}
                    viewport={{ once: false, amount: 0.6 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => setSelectedDay(row.dayIndex)}
                    className={`cursor-pointer rounded-[1.25rem] p-1 transition-shadow duration-300 ${
                      isFocused || isToday
                        ? "bg-accent/25 ring-1 ring-accent shadow-[0_14px_30px_-20px_rgba(168,127,95,0.45)]"
                        : "bg-surface/65 ring-1 ring-accent-soft/55"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4 rounded-[calc(1.25rem-0.25rem)] bg-background px-4 py-3 sm:px-5">
                      <div className="flex items-center gap-3">
                        <span className="font-display text-base font-medium text-ink">
                          {row.day}
                        </span>
                        {isToday && (
                          <span className="rounded-full bg-accent px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-background">
                            Hoje
                          </span>
                        )}
                      </div>
                      <span
                        className={`text-sm font-bold ${
                          row.closed ? "text-ink-muted" : "text-ink"
                        }`}
                      >
                        {row.hours}
                      </span>
                    </div>
                  </motion.li>
                );
              })}
            </ul>

            {/* Endereço + Telefone + CTAs */}
            <div className="mt-8 rounded-[1.75rem] bg-surface/80 p-2 ring-1 ring-accent-soft/65">
              <div className="rounded-[calc(1.75rem-0.5rem)] bg-background p-6">
                <div className="flex items-start gap-3">
                  <MapPin weight="light" className="mt-0.5 h-5 w-5 shrink-0 text-accent-dark" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent-dark">
                      Endereço
                    </p>
                    <p className="mt-1 text-base text-ink">{siteData.endereco}</p>
                  </div>
                </div>

                <div className="mt-4 flex items-start gap-3">
                  <Phone weight="light" className="mt-0.5 h-5 w-5 shrink-0 text-accent-dark" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent-dark">
                      Telefone & WhatsApp
                    </p>
                    <a
                      href={`tel:${siteData.telefone_internacional.replace(/\s+/g, "")}`}
                      className="mt-1 inline-block text-base font-bold text-ink underline decoration-accent-soft underline-offset-4 hover:text-accent-dark"
                    >
                      {siteData.telefone}
                    </a>
                  </div>
                </div>

                <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <MapsRippleButton label="Visitar nossa página no Google Maps" />
                  <WhatsAppButton label="Pedir pelo WhatsApp" />
                </div>
              </div>
            </div>
          </div>

          {/* Coluna Direita: Foto Google Maps 6 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="rounded-[2.25rem] bg-surface/80 p-2 shadow-[0_28px_60px_-34px_rgba(44,36,27,0.3)] ring-1 ring-accent-soft/65 sm:p-2.5">
              <div className="aspect-square overflow-hidden rounded-[calc(2.25rem-0.5rem)] bg-surface">
                <img
                  src={locationPhoto.url}
                  alt={locationPhoto.alt}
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
      </div>
    </section>
  );
}
