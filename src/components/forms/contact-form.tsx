"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";

import { siteConfig } from "@/config/site";

const fieldClassName =
  "min-h-13 w-full border border-apex-black/20 bg-transparent px-4 text-sm text-apex-black outline-none transition-colors placeholder:text-apex-black/35 focus:border-apex-red";

export function ContactForm() {
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("name") ?? "");
    const phone = String(data.get("phone") ?? "");
    const vehicle = String(data.get("vehicle") ?? "");
    const service = String(data.get("service") ?? "");
    const message = String(data.get("message") ?? "");

    const whatsappMessage = [
      "Olá! Gostaria de solicitar uma avaliação na Apex Performance.",
      "",
      `Nome: ${name}`,
      `Telefone: ${phone}`,
      `Veículo: ${vehicle}`,
      `Interesse: ${service}`,
      message ? `Observações: ${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://wa.me/?text=${encodeURIComponent(whatsappMessage)}`,
      "_blank",
      "noopener,noreferrer",
    );

    setStatus("Mensagem preparada. Conclua o envio no WhatsApp.");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-8"
      aria-describedby="form-status"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-apex-black/65">
          Nome
          <input
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Seu nome"
            className={fieldClassName}
          />
        </label>

        <label className="grid gap-2 text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-apex-black/65">
          WhatsApp
          <input
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            placeholder="(11) 99999-9999"
            className={fieldClassName}
          />
        </label>

        <label className="grid gap-2 text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-apex-black/65">
          Veículo
          <input
            name="vehicle"
            type="text"
            required
            placeholder="Marca e modelo"
            className={fieldClassName}
          />
        </label>

        <label className="grid gap-2 text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-apex-black/65">
          Serviço de interesse
          <select
            name="service"
            required
            defaultValue=""
            className={fieldClassName}
          >
            <option value="" disabled>
              Selecione
            </option>

            {siteConfig.services.map((service) => (
              <option key={service.number} value={service.name}>
                {service.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="mt-5 grid gap-2 text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-apex-black/65">
        Observações
        <textarea
          name="message"
          rows={5}
          placeholder="Conte brevemente o que você busca"
          className={`${fieldClassName} resize-y py-4`}
        />
      </label>

      <button
        type="submit"
        className="mt-6 inline-flex min-h-14 w-full items-center justify-center gap-3 bg-apex-red-action px-7 text-xs font-extrabold uppercase tracking-[0.16em] text-white transition-colors hover:bg-apex-black sm:w-auto"
      >
        Preparar mensagem
        <MessageCircle aria-hidden="true" size={18} strokeWidth={1.8} />
        <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.8} />
      </button>

      <p
        id="form-status"
        aria-live="polite"
        className="mt-4 min-h-5 text-xs font-semibold text-apex-black/55"
      >
        {status}
      </p>
    </form>
  );
}