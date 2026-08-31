import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { AuthorityStrip } from "@/components/sections/authority-strip";
import { Contact } from "@/components/sections/contact";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { Process } from "@/components/sections/process";
import { Results } from "@/components/sections/results";
import { Services } from "@/components/sections/services";
import { Testimonials } from "@/components/sections/testimonials";
import { WhatsappButton } from "@/components/shared/whatsapp-button";

export default function Home() {
  return (
    <>
      <a
        href="#conteudo-principal"
        className="fixed left-4 top-4 z-[100] -translate-y-24 bg-apex-red-action px-4 py-3 text-xs font-extrabold uppercase tracking-[0.14em] text-white transition-transform focus:translate-y-0"
      >
        Pular para o conteúdo
      </a>

      <SiteHeader />

      <main id="conteudo-principal" tabIndex={-1}>
        <Hero />
        <AuthorityStrip />
        <Services />
        <Results />
        <Process />
        <Testimonials />
        <Faq />
        <Contact />
      </main>

      <SiteFooter />
      <WhatsappButton />
    </>
  );
}