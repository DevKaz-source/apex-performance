import { Container } from "@/components/shared/container";
import { siteConfig } from "@/config/site";

export function AuthorityStrip() {
  return (
    <aside
      aria-label="Indicadores demonstrativos da Apex Performance"
      className="border-y border-white/10 bg-apex-graphite"
    >
      <Container className="grid lg:grid-cols-[1fr_3fr]">
        <div className="flex min-h-28 items-center border-b border-white/10 py-6 lg:border-b-0 lg:border-r lg:pr-10">
          <p className="text-[0.62rem] font-extrabold uppercase leading-5 tracking-[0.22em] text-white/55">
            Padrão Apex
            <span className="block text-white">Precisão sem atalhos</span>
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3">
          {siteConfig.metrics.map((metric) => (
            <div
              key={metric.label}
              className="flex min-h-28 items-center gap-4 border-b border-white/10 py-6 last:border-b-0 sm:border-b-0 sm:border-r sm:px-7 sm:last:border-r-0 lg:px-10"
            >
              <strong className="font-display text-4xl font-semibold uppercase leading-none text-white lg:text-5xl">
                {metric.value}
              </strong>

              <span className="max-w-24 text-[0.6rem] font-bold uppercase leading-4 tracking-[0.16em] text-white/55">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </Container>

      <p className="sr-only">
        Os indicadores apresentados são ilustrativos para este projeto de
        portfólio.
      </p>
    </aside>
  );
}