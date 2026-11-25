import { siteData } from "../data/siteData";
import { BrandMark } from "./BrandMark";

export function Footer() {
  return (
    <footer className="border-t border-accent-soft/55 bg-surface/65 py-16 pb-28 lg:pb-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandMark />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-muted">
              Um café acolhedor e gastronômico na Encruzilhada, Recife. Pequeno, íntimo e essencial.
            </p>
            <p className="mt-3 text-xs font-bold uppercase tracking-[0.18em] text-accent-dark">
              ★ {siteData.nota.toFixed(1).replace(".", ",")} ({siteData.total_avaliacoes} avaliações no Google)
            </p>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-accent-dark">
              Onde Estamos
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink">{siteData.endereco}</p>
            <p className="mt-2 text-sm text-ink-muted">
              Tel / WhatsApp:{" "}
              <a
                href={`tel:${siteData.telefone_internacional.replace(/\s+/g, "")}`}
                className="font-bold text-ink underline decoration-accent-soft underline-offset-4"
              >
                {siteData.telefone}
              </a>
            </p>
            <p className="mt-2 text-xs text-ink-muted">
              Terça a Sexta: 12h às 20h · Sábado e Domingo: 08h às 20h
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-accent-dark">
              Canais Oficiais
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href={siteData.link_whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink underline decoration-accent-soft underline-offset-4 hover:text-accent-dark"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={siteData.link_google_maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink underline decoration-accent-soft underline-offset-4 hover:text-accent-dark"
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
                    className="text-ink underline decoration-accent-soft underline-offset-4 hover:text-accent-dark"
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
                    className="text-ink underline decoration-accent-soft underline-offset-4 hover:text-accent-dark"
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
                    className="text-ink underline decoration-accent-soft underline-offset-4 hover:text-accent-dark"
                  >
                    Anota AI
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-accent-soft/45 pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {siteData.nome} · {siteData.cidade}, PE.</p>
          <p>Dados, fotos e avaliações reais verificadas.</p>
        </div>
      </div>
    </footer>
  );
}
