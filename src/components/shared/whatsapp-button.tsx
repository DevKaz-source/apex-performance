import { MessageCircle } from "lucide-react";

import { siteConfig } from "@/config/site";

export function WhatsappButton() {
  const href = `https://wa.me/?text=${encodeURIComponent(
    siteConfig.contact.whatsappMessage,
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Abrir demonstração de atendimento no WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex min-h-13 items-center justify-center gap-3 border border-white/20 bg-apex-red-action px-4 text-white shadow-2xl transition-transform hover:-translate-y-1 sm:px-5"
    >
      <MessageCircle aria-hidden="true" size={20} strokeWidth={1.8} />

      <span className="hidden text-[0.62rem] font-extrabold uppercase tracking-[0.16em] sm:inline">
        WhatsApp
      </span>
    </a>
  );
}