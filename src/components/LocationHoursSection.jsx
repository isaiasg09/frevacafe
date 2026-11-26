import { useState } from "react";
import { motion } from "motion/react";
import { Clock, MapPin, Phone } from "@phosphor-icons/react";
import { getRecifeStatus, scheduleRows, siteData } from "../data/siteData";
import { MapsRippleButton, WhatsAppButton } from "./CtaButtons";

export function LocationHoursSection() {
  const status = getRecifeStatus();
  const [selectedDay, setSelectedDay] = useState(status.dayIndex);
  const locationPhoto = siteData.fotos[5];
  const activeSchedule =
    scheduleRows.find((r) => r.dayIndex === selectedDay) ?? scheduleRows[1];

  return (
    <section
      id="horarios"
      className="relative z-10 pt-14 pb-20 md:pt-18 md:pb-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Esquerda (6 cols): Foto Google Maps 6 protagonista em altura total + endereço & telefone */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="flex lg:col-span-6"
          >
            <div className="flex w-full flex-col rounded-[2.25rem] bg-surface/85 p-2 shadow-[0_26px_60px_-34px_rgba(44,36,27,0.3)] ring-1 ring-sage/30 sm:p-2.5">
              <div className="relative min-h-[380px] flex-1 overflow-hidden rounded-[calc(2.25rem-0.5rem)] bg-surface lg:min-h-[520px]">
                <img
                  src={locationPhoto.url}
                  alt={locationPhoto.alt}
                  width={1080}
                  height={1080}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-ink/80 via-ink/35 to-transparent"
                />

                <div className="absolute right-4 bottom-4 left-4 rounded-[1.5rem] bg-background/92 p-4 text-ink shadow-md ring-1 ring-sage/30 backdrop-blur-md sm:p-5">
                  <div className="flex items-start gap-3">
                    <MapPin
                      weight="fill"
                      className="mt-0.5 h-5 w-5 shrink-0 text-sage-deep"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-sage-deep">
                        Encruzilhada · Recife
                      </p>
                      <p className="mt-0.5 text-sm font-medium leading-snug text-ink">
                        {siteData.endereco}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-sage/20 pt-3">
                    <a
                      href={`tel:${siteData.telefone_internacional.replace(/\s+/g, "")}`}
                      className="inline-flex items-center gap-2 text-sm font-bold text-ink underline decoration-sage/50 underline-offset-4 hover:text-sage-deep"
                    >
                      <Phone weight="light" className="h-4 w-4 text-sage-deep" aria-hidden="true" />
                      <span>{siteData.telefone}</span>
                    </a>

                    <span className="text-xs font-medium text-sage-deep">
                      Estacionamento no local
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Direita (6 cols): Painel arquitetônico balanceado sem lista longa nem espaço branco */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="flex lg:col-span-6"
          >
            <div className="flex w-full flex-col rounded-[2.25rem] bg-surface/85 p-2 shadow-[0_26px_60px_-34px_rgba(44,36,27,0.26)] ring-1 ring-sage/30 sm:p-2.5">
              <div className="flex flex-1 flex-col justify-between gap-6 rounded-[calc(2.25rem-0.5rem)] bg-background p-6 shadow-[inset_0_1px_1px_rgba(255,255,255,0.85)] sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="h-px w-8 bg-sage" aria-hidden="true" />
                      <span className="text-xs font-bold uppercase tracking-[0.2em] text-sage-deep">
                        05 · Localização e Horários
                      </span>
                    </div>

                    <span
                      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold ring-1 ${
                        status.isOpen
                          ? "bg-sage-surface text-sage-deep ring-sage/35"
                          : "bg-surface text-ink ring-accent-soft/75"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 rounded-full ${
                          status.isOpen ? "bg-sage-deep" : "bg-accent-dark"
                        }`}
                      />
                      {status.label}
                    </span>
                  </div>

                  <h2 className="mt-5 font-display text-3xl font-medium leading-tight text-ink sm:text-4xl">
                    Horários claros para você nunca dar viagem perdida.
                  </h2>

                  {/* 2 cartões principais de resumo lado a lado */}
                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl bg-sage-surface/55 p-4 ring-1 ring-sage/25">
                      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-sage-deep">
                        Terça a Sexta
                      </p>
                      <p className="mt-1 font-display text-2xl font-medium text-ink">
                        12h às 20h
                      </p>
                      <p className="mt-1 text-xs text-ink-muted">
                        Almoço leve, tarde & café
                      </p>
                    </div>

                    <div className="rounded-2xl bg-surface/80 p-4 ring-1 ring-accent-soft/65">
                      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-dark">
                        Sábado e Domingo
                      </p>
                      <p className="mt-1 font-display text-2xl font-medium text-ink">
                        08h às 20h
                      </p>
                      <p className="mt-1 text-xs text-ink-muted">
                        Café da manhã & brunch
                      </p>
                    </div>
                  </div>

                  {/* Grade compacta interativa dos 7 dias (sem lista empilhada vazia) */}
                  <div className="mt-6 rounded-2xl bg-surface/55 p-4 ring-1 ring-sage/20">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-ink-muted">
                        <Clock weight="light" className="h-3.5 w-3.5 text-sage-deep" aria-hidden="true" />
                        Semana completa
                      </span>
                      <span className="text-xs font-bold text-sage-deep">
                        {activeSchedule.day}: {activeSchedule.hours}
                      </span>
                    </div>

                    <div
                      role="tablist"
                      aria-label="Selecionar dia da semana"
                      className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-7"
                    >
                      {scheduleRows.map((row) => {
                        const isToday = row.dayIndex === status.dayIndex;
                        const isSelected = row.dayIndex === selectedDay;

                        return (
                          <motion.button
                            key={row.day}
                            type="button"
                            role="tab"
                            aria-selected={isSelected}
                            whileInView={isToday ? { scale: 1.03 } : { scale: 1 }}
                            whileTap={{ scale: 0.97 }}
                            viewport={{ once: false, amount: 0.6 }}
                            onClick={() => setSelectedDay(row.dayIndex)}
                            className={`relative flex flex-col items-center justify-center rounded-xl px-2 py-2.5 text-center transition-colors duration-200 ${
                              isSelected
                                ? "text-background"
                                : row.closed
                                  ? "bg-background/70 text-ink-muted ring-1 ring-accent-soft/45 hover:bg-background"
                                  : "bg-background text-ink ring-1 ring-sage/25 hover:bg-sage-surface/50"
                            }`}
                          >
                            {isSelected && (
                              <motion.span
                                layoutId="active-day-pill"
                                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                className="absolute inset-0 -z-0 rounded-xl bg-sage-deep"
                              />
                            )}
                            <span className="relative z-10 text-xs font-bold">
                              {row.shortDay}
                            </span>
                            <span
                              className={`relative z-10 mt-0.5 text-[10px] ${
                                isSelected ? "text-sage-surface" : "text-ink-muted"
                              }`}
                            >
                              {row.closed ? "Fech." : `${String(row.openHour).padStart(2, "0")}h`}
                            </span>
                            {isToday && (
                              <span
                                aria-label="Hoje"
                                className={`relative z-10 mt-1 h-1.5 w-1.5 rounded-full ${
                                  isSelected ? "bg-accent-soft" : "bg-sage"
                                }`}
                              />
                            )}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-stretch gap-3 border-t border-sage/20 pt-5 sm:flex-row sm:flex-wrap sm:items-center">
                  <MapsRippleButton label="Visitar no Google Maps" />
                  <WhatsAppButton label="Pedir pelo WhatsApp" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
