import { ArrowUpRight, Clock3, MapPin } from "lucide-react";

import { ContactForm } from "@/components/forms/contact-form";
import { Container } from "@/components/shared/container";
import { siteConfig } from "@/config/site";

export function Contact() {
  return (
    <section
      id="contato"
      aria-labelledby="contact-title"
      className="bg-apex-black py-24 text-white sm:py-28 lg:py-36"
    >
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-3">
            <p className="flex items-center gap-3 text-[0.65rem] font-extrabold uppercase tracking-[0.22em] text-white/50">
              <span className="h-px w-9 bg-apex-red" />
              Contato / 06
            </p>
          </div>

          <div className="lg:col-span-9">
            <h2
              id="contact-title"
              className="max-w-5xl font-display text-5xl font-semibold uppercase leading-[0.88] tracking-[-0.025em] sm:text-6xl lg:text-8xl"
            >
              Seu carro merece
              <span className="block text-apex-red">um padrão acima.</span>
            </h2>
          </div>
        </div>

        <div className="mt-16 grid border-y border-white/15 lg:mt-20 lg:grid-cols-12">
          <div className="py-10 lg:col-span-5 lg:border-r lg:border-white/15 lg:pr-10">
            <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.2em] text-white/40">
              Localização demonstrativa
            </p>

            <address className="mt-6 not-italic">
              <p className="font-display text-4xl font-medium uppercase leading-none tracking-wide sm:text-5xl">
                {siteConfig.contact.address}
              </p>

              <p className="mt-3 text-sm text-white/55">
                {siteConfig.contact.city}
              </p>
            </address>

            <div className="mt-8 grid gap-5 border-y border-white/15 py-6 sm:grid-cols-2">
              <div className="flex gap-3">
                <Clock3
                  aria-hidden="true"
                  size={18}
                  className="mt-1 shrink-0 text-apex-red"
                />

                <div className="text-xs leading-6 text-white/55">
                  {siteConfig.contact.hours.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <MapPin
                  aria-hidden="true"
                  size={18}
                  className="mt-1 shrink-0 text-apex-red"
                />

                <div className="text-xs leading-6 text-white/55">
                  <span className="block">
                    {siteConfig.contact.phone}
                  </span>

                  <span className="block">
                    {siteConfig.contact.email}
                  </span>
                </div>
              </div>
            </div>

            <div className="relative mt-8 aspect-[4/3] overflow-hidden border border-white/15 bg-apex-graphite">
              <iframe
                title="Mapa demonstrativo da região da Apex Performance"
                src={siteConfig.contact.mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="absolute inset-0 h-full w-full opacity-75"
                style={{
                  filter: "grayscale(1) contrast(1.2) brightness(0.7)",
                }}
              />
            </div>

            <a
              href={siteConfig.contact.mapHref}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-[0.62rem] font-extrabold uppercase tracking-[0.18em] text-white transition-colors hover:text-apex-red"
            >
              Abrir região no mapa
              <ArrowUpRight aria-hidden="true" size={15} />
            </a>
          </div>

          <div className="bg-apex-ivory p-6 text-apex-black sm:p-10 lg:col-span-7 lg:p-12">
            <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.2em] text-apex-red">
              Solicite uma avaliação
            </p>

            <h3 className="mt-5 max-w-xl font-display text-4xl font-medium uppercase leading-none tracking-wide sm:text-5xl">
              Conte o que seu veículo precisa.
            </h3>

            <p className="mt-5 max-w-xl text-sm leading-7 text-apex-black/55">
              Selecione dados fictícios para visualizar uma mensagem de exemplo.
              Se quiser, você pode abri-la no WhatsApp, sem destinatário definido.
            </p>

            <ContactForm />

            <p className="mt-5 border-t border-apex-black/15 pt-5 text-[0.58rem] font-bold uppercase leading-5 tracking-[0.14em] text-apex-black/35">
              * Contatos, endereço e horários ilustrativos. Este formulário aceita somente
              exemplos e não envia nem armazena dados pessoais.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}