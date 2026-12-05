"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  MessageCircle,
  RotateCcw,
} from "lucide-react";
import { siteConfig } from "@/config/site";

const SERVICE_OPTIONS = [
  ...siteConfig.services.map((s) => ({ value: s.slug, label: s.title })),
  ...siteConfig.projectServices.map((p) => ({ value: p.slug, label: p.title })),
];

const OPERATION_TYPES = [
  "Importación",
  "Exportación",
  "Transporte nacional",
  "Logística integral puerta a puerta (3PL)",
] as const;

interface QuoteFormData {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  operationType: string;
  origin: string;
  destination: string;
  cargoDetails: string;
  website: string;
}

export function QuoteForm() {
  const searchParams = useSearchParams();
  const initialServiceSlug = searchParams.get("servicio") ?? "";
  const validInitialService = SERVICE_OPTIONS.some(
    (opt) => opt.value === initialServiceSlug
  )
    ? initialServiceSlug
    : siteConfig.services[0].slug;

  const [formData, setFormData] = useState<QuoteFormData>({
    fullName: "",
    company: "",
    email: "",
    phone: "",
    service: validInitialService,
    operationType: OPERATION_TYPES[0],
    origin: "",
    destination: "",
    cargoDetails: "",
    website: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const selectedServiceLabel =
    SERVICE_OPTIONS.find((opt) => opt.value === formData.service)?.label ??
    formData.service;

  const buildSummaryText = () => {
    const lines = [
      "Solicitud de cotización — Grupo Kairos",
      `Nombre: ${formData.fullName}`,
      formData.company ? `Empresa: ${formData.company}` : null,
      `Correo: ${formData.email}`,
      `Teléfono: ${formData.phone}`,
      `Servicio: ${selectedServiceLabel}`,
      `Tipo de operación: ${formData.operationType}`,
      formData.origin ? `Origen: ${formData.origin}` : null,
      formData.destination ? `Destino: ${formData.destination}` : null,
      formData.cargoDetails
        ? `Detalles de la carga: ${formData.cargoDetails}`
        : null,
    ].filter(Boolean);

    return lines.join("\n");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          serviceLabel: selectedServiceLabel,
        }),
      });

      const result = (await response.json()) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !result.ok) {
        setErrorMessage(
          result.error ||
            "No pudimos enviar tu solicitud. Intenta de nuevo o escríbenos por WhatsApp."
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setErrorMessage(
        "Ocurrió un error de conexión al enviar tu solicitud. Intenta de nuevo o contáctanos por WhatsApp."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmitted(false);
    setErrorMessage(null);
    setFormData({
      fullName: "",
      company: "",
      email: "",
      phone: "",
      service: validInitialService,
      operationType: OPERATION_TYPES[0],
      origin: "",
      destination: "",
      cargoDetails: "",
      website: "",
    });
  };

  const whatsappUrl = `https://wa.me/50488339844?text=${encodeURIComponent(
    buildSummaryText()
  )}`;

  if (submitted) {
    return (
      <div className="border border-border-subtle bg-white p-7 sm:p-9">
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[2px] bg-brand-crimson text-white">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-brand-charcoal">
              Solicitud enviada correctamente
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Hemos recibido los detalles de tu operación en{" "}
              <strong className="text-brand-charcoal">
                {siteConfig.contact.email}
              </strong>
              . Nuestro equipo revisará tu solicitud y se pondrá en contacto
              contigo a la brevedad.
            </p>
          </div>
        </div>

        <div className="mt-6 border-t border-border-subtle pt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-[2px] bg-brand-crimson px-5 py-3 text-sm font-semibold text-white hover:bg-brand-crimson-dark transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            Dar seguimiento por WhatsApp
          </a>
          <button
            type="button"
            onClick={resetForm}
            className="inline-flex items-center justify-center gap-2 rounded-[2px] border border-border-subtle bg-white px-5 py-3 text-sm font-semibold text-brand-charcoal hover:border-brand-charcoal transition-colors"
          >
            <RotateCcw className="h-4 w-4" />
            Enviar otra cotización
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-border-subtle bg-white p-7 sm:p-9 space-y-5"
    >
      <div>
        <h3 className="text-xl font-bold tracking-tight text-brand-charcoal">
          Solicitud de cotización
        </h3>
        <p className="mt-1 text-xs text-slate-500">
          Completa los datos de tu operación y recibe una respuesta directa de
          nuestro equipo comercial.
        </p>
      </div>

      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Sitio web</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={formData.website}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, website: e.target.value }))
          }
        />
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="flex items-start gap-2.5 border border-red-200 bg-red-50 p-3.5 text-xs text-red-800"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-brand-crimson" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="block text-[11px] font-semibold uppercase tracking-wider text-slate-700"
          >
            Nombre completo *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            disabled={isSubmitting}
            value={formData.fullName}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, fullName: e.target.value }))
            }
            placeholder="Ej. Carlos Mendoza"
            className="mt-1.5 block w-full rounded-[2px] border border-border-subtle bg-white px-3.5 py-2.5 text-sm text-brand-charcoal placeholder:text-slate-400 focus:border-brand-crimson focus:outline-none disabled:opacity-60"
          />
        </div>

        <div>
          <label
            htmlFor="company"
            className="block text-[11px] font-semibold uppercase tracking-wider text-slate-700"
          >
            Empresa
          </label>
          <input
            id="company"
            name="company"
            type="text"
            disabled={isSubmitting}
            value={formData.company}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, company: e.target.value }))
            }
            placeholder="Nombre de tu empresa"
            className="mt-1.5 block w-full rounded-[2px] border border-border-subtle bg-white px-3.5 py-2.5 text-sm text-brand-charcoal placeholder:text-slate-400 focus:border-brand-crimson focus:outline-none disabled:opacity-60"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-[11px] font-semibold uppercase tracking-wider text-slate-700"
          >
            Correo electrónico *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            disabled={isSubmitting}
            value={formData.email}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, email: e.target.value }))
            }
            placeholder="nombre@empresa.com"
            className="mt-1.5 block w-full rounded-[2px] border border-border-subtle bg-white px-3.5 py-2.5 text-sm text-brand-charcoal placeholder:text-slate-400 focus:border-brand-crimson focus:outline-none disabled:opacity-60"
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-[11px] font-semibold uppercase tracking-wider text-slate-700"
          >
            Teléfono / WhatsApp *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            disabled={isSubmitting}
            value={formData.phone}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, phone: e.target.value }))
            }
            placeholder="(504) 0000-0000"
            className="mt-1.5 block w-full rounded-[2px] border border-border-subtle bg-white px-3.5 py-2.5 text-sm text-brand-charcoal placeholder:text-slate-400 focus:border-brand-crimson focus:outline-none disabled:opacity-60"
          />
        </div>

        <div>
          <label
            htmlFor="service"
            className="block text-[11px] font-semibold uppercase tracking-wider text-slate-700"
          >
            Servicio requerido *
          </label>
          <select
            id="service"
            name="service"
            disabled={isSubmitting}
            value={formData.service}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, service: e.target.value }))
            }
            className="mt-1.5 block w-full rounded-[2px] border border-border-subtle bg-white px-3.5 py-2.5 text-sm text-brand-charcoal focus:border-brand-crimson focus:outline-none disabled:opacity-60"
          >
            <optgroup label="Servicios 3PL principales">
              {siteConfig.services.map((service) => (
                <option key={service.id} value={service.slug}>
                  {service.title}
                </option>
              ))}
            </optgroup>
            <optgroup label="Proyectos especiales (Project Cargo)">
              {siteConfig.projectServices.map((project) => (
                <option key={project.id} value={project.slug}>
                  {project.title}
                </option>
              ))}
            </optgroup>
          </select>
        </div>

        <div>
          <label
            htmlFor="operationType"
            className="block text-[11px] font-semibold uppercase tracking-wider text-slate-700"
          >
            Tipo de operación
          </label>
          <select
            id="operationType"
            name="operationType"
            disabled={isSubmitting}
            value={formData.operationType}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                operationType: e.target.value,
              }))
            }
            className="mt-1.5 block w-full rounded-[2px] border border-border-subtle bg-white px-3.5 py-2.5 text-sm text-brand-charcoal focus:border-brand-crimson focus:outline-none disabled:opacity-60"
          >
            {OPERATION_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="origin"
            className="block text-[11px] font-semibold uppercase tracking-wider text-slate-700"
          >
            Origen
          </label>
          <input
            id="origin"
            name="origin"
            type="text"
            disabled={isSubmitting}
            value={formData.origin}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, origin: e.target.value }))
            }
            placeholder="Ciudad / Puerto / País de origen"
            className="mt-1.5 block w-full rounded-[2px] border border-border-subtle bg-white px-3.5 py-2.5 text-sm text-brand-charcoal placeholder:text-slate-400 focus:border-brand-crimson focus:outline-none disabled:opacity-60"
          />
        </div>

        <div>
          <label
            htmlFor="destination"
            className="block text-[11px] font-semibold uppercase tracking-wider text-slate-700"
          >
            Destino
          </label>
          <input
            id="destination"
            name="destination"
            type="text"
            disabled={isSubmitting}
            value={formData.destination}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, destination: e.target.value }))
            }
            placeholder="Ej. San Pedro Sula, Honduras"
            className="mt-1.5 block w-full rounded-[2px] border border-border-subtle bg-white px-3.5 py-2.5 text-sm text-brand-charcoal placeholder:text-slate-400 focus:border-brand-crimson focus:outline-none disabled:opacity-60"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="cargoDetails"
          className="block text-[11px] font-semibold uppercase tracking-wider text-slate-700"
        >
          Detalles de la carga *
        </label>
        <textarea
          id="cargoDetails"
          name="cargoDetails"
          rows={4}
          required
          disabled={isSubmitting}
          value={formData.cargoDetails}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, cargoDetails: e.target.value }))
          }
          placeholder="Tipo de mercancía, peso o volumen estimado, modalidad (FCL/LCL, FTL/LTL, aérea), y si requieres gestión aduanera o seguro."
          className="mt-1.5 block w-full rounded-[2px] border border-border-subtle bg-white px-3.5 py-2.5 text-sm text-brand-charcoal placeholder:text-slate-400 focus:border-brand-crimson focus:outline-none disabled:opacity-60"
        />
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[11px] leading-relaxed text-slate-500 max-w-xs">
          Tu solicitud se enviará directamente al equipo comercial de{" "}
          {siteConfig.name} ({siteConfig.contact.email}).
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 rounded-[2px] bg-brand-crimson px-6 py-3 text-sm font-semibold text-white hover:bg-brand-crimson-dark transition-colors shrink-0 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Enviando…
            </>
          ) : (
            <>
              Enviar solicitud
              <ArrowUpRight className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
