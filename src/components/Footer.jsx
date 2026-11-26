import { siteData } from "../data/siteData";
import { BrandMark } from "./BrandMark";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-sage/25 bg-sage-surface/40 py-14 pb-28 lg:pb-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandMark tone="sage" size="lg" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-muted">
              Um café acolhedor e gastronômico na Encruzilhada, Recife. Pequeno, íntimo e essencial.
            </p>
            <p className="mt-3 text-xs font-bold uppercase tracking-[0.18em] text-sage-deep">
              ★ {siteData.nota.toFixed(1).replace(".", ",")} ({siteData.total_avaliacoes} avaliações no Google)
            </p>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-sage-deep">
              Onde Estamos
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink">{siteData.endereco}</p>
            <p className="mt-2 text-sm text-ink-muted">
              Tel / WhatsApp:{" "}
              <a
                href={`tel:${siteData.telefone_internacional.replace(/\s+/g, "")}`}
                className="font-bold text-ink underline decoration-sage/50 underline-offset-4 hover:text-sage-deep"
              >
                {siteData.telefone}
              </a>
            </p>
            <p className="mt-2 text-xs text-ink-muted">
              Terça a Sexta: 12h às 20h · Sábado e Domingo: 08h às 20h
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-sage-deep">
              Canais Oficiais
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href={siteData.link_whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink underline decoration-sage/50 underline-offset-4 hover:text-sage-deep"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={siteData.link_google_maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink underline decoration-sage/50 underline-offset-4 hover:text-sage-deep"
                >
                  Google Maps
                </a>
              </li>
              {siteData.instagram && (
                <li>
                  <a
                    href={siteData.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink underline decoration-sage/50 underline-offset-4 hover:text-sage-deep"
                  >
                    Instagram
                  </a>
                </li>
              )}
              {siteData.ifood && (
                <li>
                  <a
                    href={siteData.ifood}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink underline decoration-sage/50 underline-offset-4 hover:text-sage-deep"
                  >
                    iFood
                  </a>
                </li>
              )}
              {siteData.anota_ai && (
                <li>
                  <a
                    href={siteData.anota_ai}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink underline decoration-sage/50 underline-offset-4 hover:text-sage-deep"
                  >
                    Anota AI
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-sage/20 pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {siteData.nome} · {siteData.cidade}, PE.</p>
          <p>Dados, fotos e avaliações reais verificadas.</p>
        </div>
      </div>
    </footer>
  );
}
