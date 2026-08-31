import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/shared/container";
import { siteConfig } from "@/config/site";

export function Services() {
  return (
    <section
      id="servicos"
      aria-labelledby="services-title"
      className="bg-apex-ivory py-24 text-apex-black sm:py-28 lg:py-36"
    >
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-3">
            <p className="flex items-center gap-3 text-[0.65rem] font-extrabold uppercase tracking-[0.22em] text-apex-black/55">
              <span className="h-px w-9 bg-apex-red" />
              Serviços / 01
            </p>
          </div>

          <div className="lg:col-span-6">
            <h2
              id="services-title"
              className="font-display text-5xl font-semibold uppercase leading-[0.88] tracking-[-0.025em] sm:text-6xl lg:text-7xl"
            >
              Engenharia para
              <span className="block text-apex-red">cada superfície.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-apex-black/60 lg:col-span-3 lg:text-base">
            Cada serviço parte de uma avaliação técnica e termina com um padrão
            de acabamento pensado para preservar valor e presença.
          </p>
        </div>

        <div className="mt-16 border-b border-apex-black/20 sm:mt-20 lg:mt-24">
          {siteConfig.services.map((service) => (
            <article
              key={service.number}
              className="group relative grid gap-5 overflow-hidden border-t border-apex-black/20 py-8 transition-colors duration-300 hover:bg-apex-black hover:text-white sm:px-5 lg:grid-cols-12 lg:items-center lg:gap-8 lg:px-8 lg:py-10"
            >
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-1 origin-bottom scale-y-0 bg-apex-red transition-transform duration-300 group-hover:scale-y-100"
              />

              <span className="text-[0.62rem] font-extrabold tracking-[0.2em] text-apex-red lg:col-span-1">
                {service.number}
              </span>

              <h3 className="font-display text-4xl font-medium uppercase leading-none tracking-[-0.01em] sm:text-5xl lg:col-span-4">
                {service.name}
              </h3>

              <p className="max-w-xl text-sm leading-7 text-apex-black/60 transition-colors group-hover:text-white/60 lg:col-span-4 lg:text-base">
                {service.description}
              </p>

              <a
                href="#contato"
                aria-label={`Solicitar avaliação para ${service.name}`}
                className="flex min-h-12 items-center justify-between gap-4 border-t border-apex-black/15 pt-5 text-[0.62rem] font-extrabold uppercase tracking-[0.17em] group-hover:border-white/15 sm:border-0 sm:pt-0 lg:col-span-3"
              >
                {service.detail}

                <span className="grid size-10 shrink-0 place-items-center border border-apex-black/25 text-apex-red transition-colors group-hover:border-white/20">
                  <ArrowUpRight aria-hidden="true" size={17} />
                </span>
              </a>
            </article>
          ))}
        </div>

        <p className="mt-4 text-[0.58rem] font-bold uppercase tracking-[0.16em] text-apex-black/35">
          * Informações e indicadores ilustrativos para demonstração de
          portfólio.
        </p>
      </Container>
    </section>
  );
}