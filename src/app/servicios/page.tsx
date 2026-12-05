import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import { ServiceIcon } from "@/components/ServiceIcon";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Transporte marítimo FCL/LCL, transporte aéreo, transporte terrestre FTL/LTL, gestión aduanera, logística integral 3PL y seguros de carga con Grupo Kairos.",
  keywords: [
    "transporte marítimo FCL LCL Honduras",
    "transporte aéreo internacional Honduras",
    "transporte terrestre FTL LTL Honduras",
    "gestión aduanera Honduras",
    "logística integral 3PL puerta a puerta",
    "seguros de carga Honduras",
    "project cargo Honduras",
    "consolidación de carga San Pedro Sula",
  ],
  alternates: {
    canonical: "/servicios",
  },
  openGraph: {
    title: `Servicios Logísticos 3PL | ${siteConfig.name}`,
    description:
      "Transporte marítimo FCL/LCL, transporte aéreo, transporte terrestre FTL/LTL, gestión aduanera, logística integral 3PL y seguros de carga.",
    url: "/servicios",
    images: [
      {
        url: siteConfig.media.integratedLogistics,
        width: 1408,
        height: 768,
        alt: `Servicios 3PL — ${siteConfig.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Servicios Logísticos 3PL | ${siteConfig.name}`,
    description:
      "Soluciones 3PL de transporte marítimo, aéreo, terrestre, gestión aduanera y seguros de carga desde Honduras.",
    images: [siteConfig.media.integratedLogistics],
  },
};

function buildWhatsAppServiceUrl(serviceTitle: string) {
  const message = `Hola, me gustaría cotizar el servicio de ${serviceTitle} con Grupo Kairos.`;
  return `https://wa.me/50488339844?text=${encodeURIComponent(message)}`;
}

export default function ServiciosPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="bg-brand-charcoal text-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-300">
              <span className="h-[2px] w-5 bg-white/60" />
              <span>Portafolio de Servicios 3PL</span>
            </div>
            <h1 className="mt-5 text-3xl font-extrabold tracking-[-0.03em] leading-[1.08] sm:text-5xl">
              Soluciones logísticas internacionales y nacionales a la medida.
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
              Desde carga marítima FCL/LCL y embarques aéreos prioritarios hasta
              transporte terrestre, coordinación aduanera y seguros de carga.
            </p>
          </div>

          {/* Sharp Architectural Anchor Bar */}
          <nav
            aria-label="Navegación rápida de servicios"
            className="mt-8 flex flex-wrap gap-2"
          >
            {siteConfig.services.map((service, index) => (
              <a
                key={service.id}
                href={`#${service.slug}`}
                className="inline-flex items-center gap-2 rounded-[2px] border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-brand-crimson hover:bg-brand-crimson hover:text-white transition-colors"
              >
                <span className="font-mono text-[11px] opacity-75">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{service.title}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Detailed 6 Core Customer Services */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          {siteConfig.services.map((service, index) => (
            <article
              key={service.id}
              id={service.slug}
              className="scroll-mt-24 border border-border-subtle bg-white"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left Narrative */}
                <div className="p-7 sm:p-10 lg:col-span-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 text-xs font-mono font-semibold text-brand-crimson">
                      <span>
                        {String(index + 1).padStart(2, "0")} /{" "}
                        {String(siteConfig.services.length).padStart(2, "0")}
                      </span>
                      <span className="h-[1px] w-6 bg-brand-crimson" />
                      <ServiceIcon name={service.icon} className="h-4 w-4" />
                    </div>

                    <h2 className="mt-4 text-2xl font-extrabold tracking-[-0.02em] text-brand-charcoal sm:text-3xl">
                      {service.title}
                    </h2>

                    <p className="mt-3 text-sm font-semibold text-brand-charcoal sm:text-base">
                      {service.tagline}
                    </p>

                    <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
                      {service.description.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 border-t border-border-subtle pt-5">
                    <p className="text-xs font-medium italic text-slate-600 sm:text-sm">
                      “{service.closingNote}”
                    </p>
                    <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                      <Link
                        href={`/contacto?servicio=${service.slug}`}
                        className="inline-flex items-center justify-center gap-2 rounded-[2px] bg-brand-crimson px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-crimson-dark transition-colors"
                      >
                        Cotizar {service.title.toLowerCase()}
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                      <a
                        href={buildWhatsAppServiceUrl(service.title)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-[2px] border border-border-subtle bg-white px-5 py-2.5 text-sm font-semibold text-brand-charcoal hover:border-brand-charcoal transition-colors"
                      >
                        <MessageCircle className="h-4 w-4 text-brand-crimson" />
                        Consultar por WhatsApp
                      </a>
                    </div>
                  </div>
                </div>

                {/* Right Scope Checklist */}
                <div className="border-t border-border-subtle bg-surface-muted p-7 sm:p-10 lg:col-span-5 lg:border-t-0 lg:border-l">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-crimson">
                    Alcance Operativo
                  </p>
                  <h3 className="mt-2 text-base font-bold text-brand-charcoal">
                    Nuestros servicios incluyen:
                  </h3>
                  <ul className="mt-5 space-y-3.5">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                      >
                        <Check className="h-4 w-4 text-brand-crimson mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Specialized Project Cargo Verticals */}
      <section className="bg-surface-muted py-20 sm:py-24 border-t border-border-subtle">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-crimson">
                <span className="h-[2px] w-5 bg-brand-crimson" />
                <span>Operaciones Especializadas</span>
              </div>
              <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.025em] text-brand-charcoal sm:text-4xl">
                Experiencia en maquinaria, carga pesada e industria.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Coordinamos también traslados de equipos industriales, carga
                sobredimensionada y proyectos que exigen planificación dedicada.
              </p>
            </div>
            <div className="lg:col-span-5 flex lg:justify-end">
              <Link
                href="/contacto?servicio=proyectos-logisticos-integrales"
                className="inline-flex items-center gap-2 rounded-[2px] bg-brand-charcoal px-5 py-3 text-sm font-semibold text-white hover:bg-brand-slate transition-colors"
              >
                Cotizar proyecto especial
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="relative aspect-[16/9] overflow-hidden border border-border-subtle bg-slate-900">
              <Image
                src={siteConfig.media.heroForklift}
                alt="Descarga de maquinaria industrial con montacargas Hyster"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[16/9] overflow-hidden border border-border-subtle bg-slate-900">
              <Image
                src={siteConfig.media.projectCargoManeuver}
                alt="Maniobra de carga sobredimensionada en plataforma"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {siteConfig.projectServices.map((project) => (
              <div
                key={project.id}
                className="flex flex-col justify-between border border-border-subtle bg-white p-6"
              >
                <div>
                  <ServiceIcon
                    name={project.icon}
                    className="h-5 w-5 text-brand-crimson"
                  />
                  <h3 className="mt-4 text-base font-bold text-brand-charcoal">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {project.shortDescription}
                  </p>
                </div>
                <Link
                  href={`/contacto?servicio=${project.slug}`}
                  className="mt-5 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-brand-crimson hover:text-brand-crimson-dark"
                >
                  Cotizar
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="¿Necesitas Asesoría para Elegir la Modalidad Ideal?"
        description="Comparamos rutas marítimas, aéreas y terrestres para equilibrar costo, seguridad y tiempo de tránsito."
      />
    </>
  );
}
