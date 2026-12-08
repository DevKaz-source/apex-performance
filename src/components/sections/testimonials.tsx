import { Container } from "@/components/shared/container";
import { siteConfig } from "@/config/site";

export function Testimonials() {
  return (
    <section
      aria-labelledby="testimonials-title"
      className="bg-apex-graphite py-24 text-white sm:py-28 lg:py-36"
    >
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-3">
            <p className="flex items-center gap-3 text-[0.65rem] font-extrabold uppercase tracking-[0.22em] text-white/50">
              <span className="h-px w-9 bg-apex-red" />
              Confiança / 04
            </p>
          </div>

          <div className="lg:col-span-6">
            <h2
              id="testimonials-title"
              className="font-display text-5xl font-semibold uppercase leading-[0.9] tracking-[-0.025em] sm:text-6xl lg:text-7xl"
            >
              Quem exige mais
              <span className="block text-apex-red">
                percebe a diferença.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-white/55 lg:col-span-3 lg:text-base">
            Depoimentos fictícios, escritos para ilustrar a experiência de
            atendimento proposta para este portfólio.
          </p>
        </div>

        <div className="mt-16 divide-y divide-white/15 border-y border-white/15 md:grid md:grid-cols-3 md:divide-x md:divide-y-0 lg:mt-20">
          {siteConfig.testimonials.map((testimonial) => (
            <blockquote
              key={testimonial.name}
              className="flex min-h-96 flex-col py-9 md:px-7 lg:px-10 lg:py-12"
            >
              <span
                aria-hidden="true"
                className="font-display text-7xl leading-none text-apex-red"
              >
                “
              </span>

              <p className="mt-4 text-lg leading-8 text-white/80">
                {testimonial.quote}
              </p>

              <footer className="mt-auto border-t border-white/15 pt-6">
                <cite className="not-italic">
                  <span className="block text-xs font-extrabold uppercase tracking-[0.18em] text-white">
                    {testimonial.name}
                  </span>

                  <span className="mt-2 block text-[0.62rem] font-bold uppercase tracking-[0.16em] text-white/40">
                    {testimonial.vehicle}
                  </span>
                </cite>
              </footer>
            </blockquote>
          ))}
        </div>

        <p className="mt-4 text-[0.58rem] font-bold uppercase tracking-[0.16em] text-white/30">
          * Nomes e depoimentos fictícios, criados exclusivamente para esta
          demonstração de portfólio.
        </p>
      </Container>
    </section>
  );
}