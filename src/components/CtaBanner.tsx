import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";

interface CtaBannerProps {
  title?: string;
  description?: string;
  primaryHref?: string;
  primaryLabel?: string;
  isAnchor?: boolean;
}

export function CtaBanner({
  title = "Cotizaciones a la Medida para tu Operación",
  description = "Cuéntanos origen, destino y tipo de carga. Nuestro equipo en San Pedro Sula te presentará una propuesta competitiva y ajustada a tus tiempos de tránsito.",
  primaryHref = "/contacto",
  primaryLabel = "Solicitar Cotización",
  isAnchor = false,
}: CtaBannerProps) {
  return (
    <section className="bg-brand-crimson text-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold tracking-[-0.02em] text-white sm:text-3xl lg:text-4xl">
              {title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/90 sm:text-base">
              {description}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
            {isAnchor ? (
              <a
                href={primaryHref}
                className="inline-flex items-center justify-center gap-2 rounded-[2px] bg-white px-6 py-3.5 text-sm font-semibold text-brand-crimson hover:bg-slate-100 transition-colors"
              >
                {primaryLabel}
                <ArrowDown className="h-4 w-4" />
              </a>
            ) : (
              <Link
                href={primaryHref}
                className="inline-flex items-center justify-center gap-2 rounded-[2px] bg-white px-6 py-3.5 text-sm font-semibold text-brand-crimson hover:bg-slate-100 transition-colors"
              >
                {primaryLabel}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            )}
            <a
              href={siteConfig.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-[2px] border border-white/60 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              Hablar por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
