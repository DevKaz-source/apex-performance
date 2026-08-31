import { Plus } from "lucide-react";

import { Container } from "@/components/shared/container";
import { siteConfig } from "@/config/site";

export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="bg-apex-ivory py-24 text-apex-black sm:py-28 lg:py-36"
    >
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-3">
            <p className="flex items-center gap-3 text-[0.65rem] font-extrabold uppercase tracking-[0.22em] text-apex-black/50">
              <span className="h-px w-9 bg-apex-red" />
              Dúvidas / 05
            </p>
          </div>

          <div className="lg:col-span-6">
            <h2
              id="faq-title"
              className="font-display text-5xl font-semibold uppercase leading-[0.9] tracking-[-0.025em] sm:text-6xl lg:text-7xl"
            >
              Antes de cuidar,
              <span className="block text-apex-red">a gente explica.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-apex-black/60 lg:col-span-3 lg:text-base">
            Informação clara faz parte de um atendimento preciso e evita
            expectativas genéricas.
          </p>
        </div>

        <div className="mt-16 border-b border-apex-black/20 lg:ml-[25%] lg:mt-20">
          {siteConfig.faq.map((item, index) => (
            <details
              key={item.question}
              className="group border-t border-apex-black/20"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-7 [&::-webkit-details-marker]:hidden sm:py-8">
                <span className="flex items-center gap-5 sm:gap-8">
                  <span className="text-[0.62rem] font-extrabold tracking-[0.2em] text-apex-red">
                    0{index + 1}
                  </span>

                  <span className="font-display text-2xl font-medium uppercase tracking-wide sm:text-3xl">
                    {item.question}
                  </span>
                </span>

                <span className="grid size-10 shrink-0 place-items-center border border-apex-black/20 text-apex-red">
                  <Plus
                    aria-hidden="true"
                    size={18}
                    className="transition-transform duration-300 group-open:rotate-45"
                  />
                </span>
              </summary>

              <p className="max-w-3xl pb-8 pl-0 text-sm leading-7 text-apex-black/60 sm:pl-14 sm:text-base sm:leading-8">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}