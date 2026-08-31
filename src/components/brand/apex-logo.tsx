import Link from "next/link";

type ApexLogoProps = {
  onClick?: () => void;
};

export function ApexLogo({ onClick }: ApexLogoProps) {
  return (
    <Link
      href="#inicio"
      onClick={onClick}
      className="group inline-flex items-center gap-3 focus-visible:outline-none"
      aria-label="Apex Performance — início"
    >
      <span
        aria-hidden="true"
        className="relative grid size-9 place-items-center overflow-hidden border border-white/20 bg-white/[0.04]"
      >
        <span className="absolute h-[2px] w-7 -rotate-[58deg] bg-apex-red transition-transform duration-300 group-hover:scale-x-110" />
        <span className="absolute h-[2px] w-5 translate-x-1.5 rotate-[58deg] bg-white" />
      </span>

      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.55rem] font-semibold tracking-[0.08em] text-white">
          APEX
        </span>

        <span className="mt-0.5 text-[0.48rem] font-bold tracking-[0.34em] text-white/50">
          PERFORMANCE
        </span>
      </span>
    </Link>
  );
}