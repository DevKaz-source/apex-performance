"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";

import { siteConfig } from "@/config/site";

const demoVehicles = ["Porsche Macan", "BMW M340i", "Audi RS Q3"];
const demoNotes = ["Priorizar a pintura", "Avaliar proteção externa"];

const fieldClassName =
  "min-h-13 w-full border border-apex-black/20 bg-transparent px-4 text-sm text-apex-black outline-none transition-colors placeholder:text-apex-black/35 focus:border-apex-red";

export function ContactForm() {
  const [preview, setPreview] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const vehicle = demoVehicles.find((item) => item === data.get("vehicle"));
    const service = siteConfig.services.find((item) => item.name === data.get("service"));
    const note = demoNotes.find((item) => item === data.get("message"));

    if (!vehicle || !service) return;

    setPreview([
      "Mensagem fictícia para a demonstração Apex Performance.",
      `Veículo: ${vehicle}`,
      `Interesse: ${service.name}`,
      note ? `Observações: ${note}` : "",
    ].filter(Boolean).join("\n"));
  }

  return (
    <form
      onSubmit={handleSubmit}
      onChange={() => setPreview("")}
      className="mt-8"
      aria-describedby="form-status"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-apex-black/65">
          Nome
          <input
            type="text"
            readOnly
            value="Cliente Exemplo"
            className={fieldClassName}
          />
        </label>

        <label className="grid gap-2 text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-apex-black/65">
          WhatsApp
          <input
            type="tel"
            readOnly
            value="(11) 00000-0000"
            className={fieldClassName}
          />
        </label>

        <label className="grid gap-2 text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-apex-black/65">
          Veículo
          <select name="vehicle" required defaultValue="" className={fieldClassName}>
            <option value="" disabled>Selecione um veículo de exemplo</option>
            {demoVehicles.map((vehicle) => <option key={vehicle}>{vehicle}</option>)}
          </select>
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
        <select name="message" defaultValue="" className={fieldClassName}>
          <option value="">Sem observações</option>
          {demoNotes.map((note) => <option key={note}>{note}</option>)}
        </select>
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
        {preview ? "Prévia pronta. Nenhuma mensagem foi enviada." : ""}
      </p>

      {preview && (
        <div className="border-t border-apex-black/15 pt-4">
          <p className="whitespace-pre-line text-sm text-apex-black">{preview}</p>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(preview)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex min-h-12 items-center font-bold text-apex-red-action underline"
          >
            Abrir exemplo no WhatsApp (nova aba)
          </a>
        </div>
      )}
    </form>
  );
}
