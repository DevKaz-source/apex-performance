import { BeforeAfterSlider } from "@/components/sections/before-after-slider";
import { Container } from "@/components/shared/container";
import { siteConfig } from "@/config/site";

export function Results() {
  return (
    <section
      id="resultados"
      aria-labelledby="results-title"
      className="bg-apex-black py-24 text-white sm:py-28 lg:py-36"
    >
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-3">
            <p className="flex items-center gap-3 text-[0.65rem] font-extrabold uppercase tracking-[0.22em] text-white/50">
              <span className="h-px w-9 bg-apex-red" />
              Resultados / 02
            </p>
          </div>

          <div className="lg:col-span-6">
            <h2
              id="results-title"
              className="font-display text-5xl font-semibold uppercase leading-[0.88] tracking-[-0.025em] sm:text-6xl lg:text-7xl"
            >
              A diferença não
              <span className="block text-apex-red">
                se promete. Se vê.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-white/55 lg:col-span-3 lg:text-base">
            Arraste o controle ou use as setas do teclado para comparar o
            acabamento antes e depois do processo demonstrativo.
          </p>
        </div>

        <div className="mt-14 sm:mt-18 lg:mt-20">
          <BeforeAfterSlider />
        </div>

        <div
          id="sobre"
          className="mt-14 grid border-b border-white/15 sm:grid-cols-3 lg:mt-20"
        >
          {siteConfig.differentials.map((item) => (
            <article
              key={item.number}
              className="border-t border-white/15 py-8 sm:border-r sm:px-6 sm:last:border-r-0 lg:px-9 lg:py-10"
            >
              <span className="text-[0.6rem] font-extrabold tracking-[0.2em] text-apex-red">
                {item.number}
              </span>

              <h3 className="mt-6 font-display text-3xl font-medium uppercase tracking-wide lg:text-4xl">
                {item.title}
              </h3>

              <p className="mt-4 max-w-sm text-sm leading-7 text-white/50">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-4 text-[0.58rem] font-bold uppercase tracking-[0.16em] text-white/30">
          * Comparação visual e informações produzidas para este projeto
          conceitual.
        </p>
      </Container>
    </section>
  );
}