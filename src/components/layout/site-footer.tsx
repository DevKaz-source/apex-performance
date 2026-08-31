import { ArrowUp } from "lucide-react";

import { ApexLogo } from "@/components/brand/apex-logo";
import { Container } from "@/components/shared/container";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-apex-black text-white">
      <Container className="py-12 sm:py-16">
        <div className="flex flex-col gap-10 border-b border-white/10 pb-10 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <ApexLogo />

            <p className="mt-6 max-w-sm text-sm leading-7 text-white/45">
              Estética automotiva de alta performance para quem exige precisão
              em cada detalhe.
            </p>
          </div>

          <nav aria-label="Navegação do rodapé">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-4 text-[0.65rem] font-extrabold uppercase tracking-[0.16em] text-white/55 sm:grid-cols-3">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}

              <li>
                <a
                  href="#faq"
                  className="transition-colors hover:text-white"
                >
                  FAQ
                </a>
              </li>

              <li>
                <a
                  href="#contato"
                  className="transition-colors hover:text-white"
                >
                  Contato
                </a>
              </li>
            </ul>
          </nav>

          <a
            href="#inicio"
            className="inline-flex size-12 items-center justify-center border border-white/15 text-white transition-colors hover:border-apex-red hover:text-apex-red"
            aria-label="Voltar ao início"
          >
            <ArrowUp aria-hidden="true" size={18} />
          </a>
        </div>

        <div className="flex flex-col gap-4 pt-6 text-[0.56rem] font-bold uppercase leading-5 tracking-[0.15em] text-white/30 sm:flex-row sm:items-end sm:justify-between">
          <p>© {currentYear} Apex Performance. Projeto conceitual.</p>

          <p className="max-w-xl sm:text-right">
            Marca, endereço, contatos, indicadores e depoimentos fictícios,
            criados exclusivamente para demonstração de portfólio.
          </p>
        </div>
      </Container>
    </footer>
  );
}