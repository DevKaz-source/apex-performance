"use client";

import Image from "next/image";
import { MoveHorizontal } from "lucide-react";
import { useId, useState } from "react";

export function BeforeAfterSlider() {
  const [position, setPosition] = useState(55);
  const sliderId = useId();

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden border border-white/15 bg-apex-graphite has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-apex-red has-[:focus-visible]:ring-offset-4 has-[:focus-visible]:ring-offset-apex-black sm:aspect-[16/9]">
      <Image
        src="/images/apex-before.webp"
        alt="Veículo antes do processo de detalhamento, com pintura opaca e marcas superficiais"
        fill
        sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) calc(100vw - 64px), (max-width: 1440px) calc(100vw - 96px), 1344px"
        className="object-cover object-[68%_center] sm:object-center"
      />

      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Image
          src="/images/apex-hero.webp"
          alt="O mesmo veículo depois do detalhamento, com brilho e reflexos restaurados"
          fill
          sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) calc(100vw - 64px), (max-width: 1440px) calc(100vw - 96px), 1344px"
          className="object-cover object-[68%_center] sm:object-center"
        />
      </div>

      <span className="absolute left-4 top-4 z-20 bg-apex-red px-3 py-2 text-[0.58rem] font-extrabold uppercase tracking-[0.18em] text-white sm:left-6 sm:top-6">
        Depois
      </span>

      <span className="absolute right-4 top-4 z-20 border border-white/20 bg-black/45 px-3 py-2 text-[0.58rem] font-extrabold uppercase tracking-[0.18em] text-white backdrop-blur-sm sm:right-6 sm:top-6">
        Antes
      </span>

      <label htmlFor={sliderId} className="sr-only">
        Comparar o veículo antes e depois do detalhamento
      </label>

      <input
        id={sliderId}
        type="range"
        min="0"
        max="100"
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        aria-valuetext={`${position}% da imagem depois visível`}
        className="peer absolute inset-0 z-40 h-full w-full touch-pan-y cursor-ew-resize opacity-0"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 z-30 w-px bg-white shadow-[0_0_22px_rgba(0,0,0,0.65)]"
        style={{ left: `${position}%` }}
      >
        <span className="absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center border border-white/35 bg-apex-red-action text-white shadow-xl sm:size-14">
          <MoveHorizontal size={22} strokeWidth={1.7} />
        </span>
      </div>
    </div>
  );
}
