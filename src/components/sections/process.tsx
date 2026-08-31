import { Container } from "@/components/shared/container";
import { siteConfig } from "@/config/site";

export function Process() {
  return (
    <section
      id="processo"
      aria-labelledby="process-title"
      className="bg-apex-ivory py-24 text-apex-black sm:py-28 lg:py-36"
    >
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-3">
            <p className="flex items-center gap-3 text-[0.65rem] font-extrabold uppercase tracking-[0.22em] text-apex-black/50">
              <span className="h-px w-9 bg-apex-red" />
              Processo / 03
            </p>
          </div>

          <div className="lg:col-span-6">
            <h2
              id="process-title"
              className="font-display text-5xl font-semibold uppercase leading-[0.9] tracking-[-0.025em] sm:text-6xl lg:text-7xl"
            >
              Precisão do primeiro
              <span className="block text-apex-red">olhar à entrega.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-apex-black/60 lg:col-span-3 lg:text-base">
            Um fluxo transparente transforma cuidado técnico em confiança antes,
            durante e depois do serviço.
          </p>
        </div>

        <div className="mt-16 grid gap-px border-y border-apex-black/15 bg-apex-black/15 md:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {siteConfig.process.map((item) => (
            <article
              key={item.number}
              className="relative flex min-h-72 flex-col bg-apex-ivory px-1 py-8 sm:p-8 lg:min-h-88"
            >
              <div className="flex items-center justify-between border-b border-apex-black/15 pb-5">
                <span className="text-xs font-extrabold tracking-[0.2em] text-apex-red">
                  {item.number}
                </span>

                <span className="text-[0.58rem] font-extrabold uppercase tracking-[0.2em] text-apex-black/40">
                  Etapa
                </span>
              </div>

              <div className="mt-auto pt-16">
                <h3 className="font-display text-4xl font-medium uppercase leading-none tracking-wide">
                  {item.title}
                </h3>

                <p className="mt-5 text-sm leading-7 text-apex-black/55">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}