import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";

import { Container } from "@/components/shared/container";

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate min-h-[100svh] overflow-hidden bg-apex-black"
    >
      <Image
        src="/images/apex-hero.webp"
        alt="Cupê esportivo grafite em um estúdio de detalhamento automotivo"
        fill
        priority
        sizes="100vw"
        className="z-0 object-cover object-[68%_center] sm:object-center"
      />

      <div className="absolute inset-0 z-10 bg-[linear-gradient(90deg,rgba(8,10,12,0.98)_0%,rgba(8,10,12,0.86)_38%,rgba(8,10,12,0.25)_72%,rgba(8,10,12,0.45)_100%)] max-md:bg-[linear-gradient(180deg,rgba(8,10,12,0.48)_0%,rgba(8,10,12,0.72)_38%,rgba(8,10,12,0.98)_82%)]" />

      <div className="hero-grid absolute inset-0 z-20 opacity-25" />

      <div
        aria-hidden="true"
        className="absolute -right-20 top-[43%] z-20 h-px w-[52vw] -rotate-[13deg] bg-gradient-to-r from-transparent via-apex-red to-transparent opacity-75"
      />

      <Container className="relative z-30 flex min-h-[100svh] items-end pb-12 pt-32 sm:pb-16 lg:items-center lg:pb-10 lg:pt-24">
        <div className="w-full">
          <div className="max-w-[760px]">
            <div className="apex-reveal mb-5 flex items-center gap-3 sm:mb-7">
              <span className="h-px w-9 bg-apex-red" />

              <p className="text-[0.65rem] font-extrabold uppercase tracking-[0.24em] text-white/65 sm:text-xs">
                Detailing · Proteção · Performance
              </p>
            </div>

            <h1
              id="hero-title"
              className="apex-reveal apex-reveal-delay-1 font-display text-[clamp(4rem,14vw,6.5rem)] font-semibold uppercase leading-[0.78] tracking-[-0.035em] text-white lg:text-[clamp(6.8rem,9.5vw,9.5rem)]"
            >
              O ápice

              <span className="text-stroke-white block text-transparent">
                está nos
              </span>

              <span className="relative inline-block">
                detalhes.

                <span
                  aria-hidden="true"
                  className="absolute -bottom-2 left-1 h-1 w-[38%] -skew-x-[32deg] bg-apex-red sm:h-1.5"
                />
              </span>
            </h1>

            <p className="apex-reveal apex-reveal-delay-2 mt-8 max-w-xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8 lg:mt-9 lg:text-lg">
              Estética automotiva de alta performance para quem não aceita um
              acabamento comum. Precisão técnica, proteção avançada e presença
              em cada superfície.
            </p>

            <div className="apex-reveal apex-reveal-delay-3 mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row">
              <a
                href="#contato"
                className="inline-flex min-h-14 items-center justify-center gap-3 bg-apex-red-action px-7 text-xs font-extrabold uppercase tracking-[0.16em] text-white transition-colors hover:bg-white hover:text-apex-black sm:min-w-56"
              >
                Solicitar avaliação
                <ArrowUpRight aria-hidden="true" size={18} />
              </a>

              <a
                href="#resultados"
                className="inline-flex min-h-14 items-center justify-center gap-3 border border-white/25 bg-black/10 px-7 text-xs font-extrabold uppercase tracking-[0.16em] text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white hover:text-apex-black sm:min-w-52"
              >
                Ver transformações
                <ArrowDown aria-hidden="true" size={17} />
              </a>
            </div>
          </div>

          <div className="mt-12 flex items-end justify-between border-t border-white/15 pt-5 lg:absolute lg:bottom-10 lg:left-12 lg:right-12 lg:mt-0">
            <p className="max-w-[13rem] text-[0.58rem] font-bold uppercase leading-5 tracking-[0.18em] text-white/40 sm:text-[0.65rem] lg:hidden">
              Projeto conceitual demonstrativo

              <span className="block text-white/75">
                São Paulo · Brasil
              </span>
            </p>

            <div className="hidden items-center gap-4 sm:flex lg:ml-auto">
              <span className="text-[0.58rem] font-bold uppercase tracking-[0.18em] text-white/40">
                Role para explorar
              </span>

              <span className="grid size-9 place-items-center border border-white/20 text-white">
                <ArrowDown aria-hidden="true" size={15} />
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}