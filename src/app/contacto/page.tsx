import { Suspense } from "react";
import type { Metadata } from "next";
import { ArrowUpRight, Check, Mail, MapPin, Phone } from "lucide-react";
import { QuoteForm } from "@/components/QuoteForm";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Cotiza tu operación de transporte marítimo, aéreo, terrestre, gestión aduanera o seguro de carga con Grupo Kairos en San Pedro Sula, Cortés, Honduras.",
  keywords: [
    "cotizar flete Honduras",
    "contacto Grupo Kairos",
    "cotización transporte marítimo Honduras",
    "cotización transporte aéreo Honduras",
    "cotización logística 3PL San Pedro Sula",
    "cotizar importación exportación Honduras",
  ],
  alternates: {
    canonical: "/contacto",
  },
  openGraph: {
    title: `Contacto y Cotizaciones | ${siteConfig.name}`,
    description:
      "Cotiza tu operación de transporte marítimo, aéreo, terrestre, gestión aduanera o seguro de carga con Grupo Kairos en San Pedro Sula, Honduras.",
    url: "/contacto",
    images: [
      {
        url: siteConfig.seo.ogImage,
        width: 1408,
        height: 768,
        alt: `Contacto — ${siteConfig.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Contacto y Cotizaciones | ${siteConfig.name}`,
    description:
      "Solicita una cotización logística 3PL con Grupo Kairos en San Pedro Sula, Honduras.",
    images: [siteConfig.seo.ogImage],
  },
};

export default function ContactoPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="bg-brand-charcoal text-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-300">
              <span className="h-[2px] w-5 bg-white/60" />
              <span>Contacto y Cotizaciones</span>
            </div>
            <h1 className="mt-5 text-3xl font-extrabold tracking-[-0.03em] leading-[1.08] sm:text-5xl">
              Cuéntenos qué necesita movilizar.
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
              Compártenos los detalles de tu operación o contáctanos
              directamente por teléfono, correo electrónico o WhatsApp.
            </p>
          </div>
        </div>
      </section>

      {/* Direct Channels + Quote Form */}
      <section className="bg-surface-muted py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Direct Contact Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="border border-border-subtle bg-white p-7 sm:p-8">
                <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-crimson">
                  <span className="h-[2px] w-5 bg-brand-crimson" />
                  <span>Canales Directos</span>
                </div>
                <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-brand-charcoal">
                  {siteConfig.name}
                </h2>

                <ul className="mt-6 space-y-5 border-t border-border-subtle pt-6 text-sm">
                  <li className="flex items-start gap-3">
                    <MapPin className="h-4 w-4 text-brand-crimson mt-0.5 shrink-0" />
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Ubicación
                      </p>
                      <p className="mt-0.5 font-medium text-brand-charcoal">
                        {siteConfig.contact.address}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <Phone className="h-4 w-4 text-brand-crimson mt-0.5 shrink-0" />
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Teléfono
                      </p>
                      <a
                        href={siteConfig.contact.phoneHref}
                        className="mt-0.5 block font-semibold text-brand-charcoal hover:text-brand-crimson transition-colors"
                      >
                        {siteConfig.contact.phoneDisplay}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <Mail className="h-4 w-4 text-brand-crimson mt-0.5 shrink-0" />
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Correo electrónico
                      </p>
                      <a
                        href={siteConfig.contact.emailHref}
                        className="mt-0.5 block font-semibold text-brand-charcoal hover:text-brand-crimson transition-colors break-all"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </div>
                  </li>
                </ul>

                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-[2px] bg-brand-crimson px-5 py-3 text-sm font-semibold text-white hover:bg-brand-crimson-dark transition-colors"
                >
                  Contactar por WhatsApp
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <div className="bg-brand-charcoal p-7 text-white">
                <h3 className="text-sm font-bold uppercase tracking-wider">
                  Datos que agilizan tu cotización
                </h3>
                <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-slate-300">
                  {[
                    "Ciudad o puerto de origen y destino final.",
                    "Modalidad deseada (FCL, LCL, aérea, FTL o LTL).",
                    "Peso bruto, volumen o dimensiones aproximadas.",
                    "Si requieres coordinación aduanera o seguro de carga.",
                  ].map((tip) => (
                    <li key={tip} className="flex items-start gap-2.5">
                      <Check className="h-3.5 w-3.5 text-brand-crimson mt-0.5 shrink-0" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="border border-border-subtle bg-white p-9 text-sm text-slate-500">
                    Cargando formulario de cotización…
                  </div>
                }
              >
                <QuoteForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
