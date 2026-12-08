"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

import { Container } from "@/components/shared/container";
import { siteConfig } from "@/config/site";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="absolute inset-x-0 top-0 z-50 border-b border-white/10 bg-apex-black/45 backdrop-blur-md">
      <Container className="flex h-20 items-center justify-between lg:h-24">
        <Link
          href="#inicio"
          onClick={closeMenu}
          className="group inline-flex items-center gap-3 focus-visible:outline-none"
          aria-label="Apex Performance — início"
        >
          <span
            aria-hidden="true"
            className="relative grid size-9 place-items-center overflow-hidden border border-white/20 bg-white/[0.04]"
          >
            <span className="absolute h-[2px] w-7 -rotate-[58deg] bg-apex-red transition-transform group-hover:scale-x-110" />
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

        <nav aria-label="Navegação principal" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-xs font-bold uppercase tracking-[0.16em] text-white/65 transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="#contato"
          className="hidden min-h-12 items-center gap-3 border border-apex-red-action bg-apex-red px-5 text-xs font-extrabold uppercase tracking-[0.14em] text-white transition-colors hover:bg-transparent lg:inline-flex"
        >
          Solicitar avaliação
          <ArrowUpRight aria-hidden="true" size={17} />
        </a>

        <button
          type="button"
          ref={menuToggleRef}
          onClick={() => setMenuOpen((current) => !current)}
          className="grid size-12 place-items-center border border-white/15 text-white transition-colors hover:border-apex-red-action hover:text-apex-red lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </Container>

      <div
        id="mobile-navigation"
        className={`absolute inset-x-0 top-20 h-[calc(100svh-5rem)] overflow-y-auto overscroll-contain border-t border-white/10 bg-apex-black px-5 py-10 transition-all duration-300 lg:hidden ${
          menuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-3 opacity-0"
        }`}
      >
        <nav aria-label="Navegação mobile">
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {siteConfig.nav.map((item, index) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={closeMenu}
                  className="flex min-h-20 items-center justify-between font-display text-3xl font-medium uppercase tracking-wide text-white"
                >
                  {item.label}

                  <span className="font-sans text-[0.65rem] tracking-[0.2em] text-white/35">
                    0{index + 1}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contato"
            onClick={closeMenu}
            className="mt-8 flex min-h-14 items-center justify-center gap-3 bg-apex-red-action px-6 text-xs font-extrabold uppercase tracking-[0.16em] text-white"
          >
            Solicitar avaliação
            <ArrowUpRight aria-hidden="true" size={18} />
          </a>
        </nav>
      </div>
    </header>
  );
}