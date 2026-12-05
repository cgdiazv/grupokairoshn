import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, MapPin } from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import { ServiceIcon } from "@/components/ServiceIcon";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Nuestra Empresa",
  description:
    "Conoce a Grupo Kairos en San Pedro Sula, Honduras: nuestro enfoque 3PL, red internacional de agentes y compromisos con tu cadena de suministro.",
  keywords: [
    "Grupo Kairos Honduras",
    "empresa logística San Pedro Sula",
    "operador 3PL Honduras",
    "agente de carga internacional Cortés",
    "compromisos logísticos Honduras",
    "red de agentes internacionales",
  ],
  alternates: {
    canonical: "/nuestra-empresa",
  },
  openGraph: {
    title: `Nuestra Empresa | ${siteConfig.name}`,
    description:
      "Conoce a Grupo Kairos en San Pedro Sula, Honduras: nuestro enfoque 3PL, red internacional de agentes y compromisos con tu cadena de suministro.",
    url: "/nuestra-empresa",
    images: [
      {
        url: siteConfig.seo.ogImage,
        width: 1408,
        height: 768,
        alt: `Nuestra Empresa — ${siteConfig.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Nuestra Empresa | ${siteConfig.name}`,
    description:
      "Conoce a Grupo Kairos en San Pedro Sula, Honduras: nuestro enfoque 3PL y red de aliados internacionales.",
    images: [siteConfig.seo.ogImage],
  },
};

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Diagnóstico y diseño de ruta",
    description:
      "Evaluamos origen, destino, tipo de carga y tiempos objetivo para proponerte la modalidad más competitiva (FCL, LCL, aérea, FTL, LTL o multimodal).",
  },
  {
    step: "02",
    title: "Coordinación documental y seguro",
    description:
      "Coordinamos requisitos documentales con aliados del área aduanera y facilitamos alternativas de aseguramiento ajustadas al valor de tu mercancía.",
  },
  {
    step: "03",
    title: "Tránsito y seguimiento continuo",
    description:
      "Conectamos proveedores, agentes en origen, navieras, aerolíneas y transportistas para mantener visibilidad y control en cada tramo.",
  },
  {
    step: "04",
    title: "Liberación y entrega puerta a puerta",
    description:
      "Acompañamos el proceso de liberación aduanera y coordinamos el traslado terrestre hasta tu planta, bodega o punto acordado.",
  },
] as const;

export default function NuestraEmpresaPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="bg-brand-charcoal text-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-300">
              <span className="h-[2px] w-5 bg-white/60" />
              <span>Nuestra Empresa</span>
            </div>
            <h1 className="mt-5 text-3xl font-extrabold tracking-[-0.03em] leading-[1.08] sm:text-5xl">
              Un solo aliado estratégico para conectar todas tus necesidades
              logísticas.
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
              Desde {siteConfig.contact.address}, en {siteConfig.name}{" "}
              coordinamos transporte internacional y logística integral (3PL),
              articulando cada etapa entre proveedores, agentes, transportistas
              y clientes.
            </p>
          </div>
        </div>
      </section>

      {/* About & Real Photography */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-crimson">
                <span className="h-[2px] w-5 bg-brand-crimson" />
                <span>Quiénes Somos</span>
              </div>
              <h2 className="text-3xl font-extrabold tracking-[-0.025em] leading-tight text-brand-charcoal sm:text-4xl">
                Logística organizada, competitiva y centrada en tu operación.
              </h2>

              <p className="text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                Entendemos que cada negocio y cada embarque tiene requerimientos
                particulares. Por eso diseñamos soluciones flexibles que integran
                transporte marítimo, aéreo y terrestre, consolidación y
                desconsolidación, coordinación aduanera y seguros de carga bajo
                una misma gestión.
              </p>

              <p className="text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                Trabajamos mediante una red internacional de agentes,
                transportistas, profesionales aduaneros y compañías aseguradoras
                especializadas, ofreciéndote un único punto de contacto para
                simplificar tus operaciones de comercio exterior y distribución
                nacional.
              </p>

              <ul className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
                {[
                  "Coordinación multimodal (Marítimo, Aéreo y Terrestre)",
                  "Operaciones de importación y exportación",
                  "Red de agentes y aliados internacionales",
                  "Seguimiento personalizado de origen a destino",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 border border-border-subtle bg-surface-muted p-3.5 text-xs font-semibold text-brand-charcoal"
                  >
                    <Check className="h-4 w-4 text-brand-crimson mt-0.5 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-2.5 pt-2 text-xs font-medium text-slate-600">
                <MapPin className="h-4 w-4 text-brand-crimson shrink-0" />
                <span>
                  Base operativa:{" "}
                  <strong className="text-brand-charcoal">
                    {siteConfig.contact.address}
                  </strong>
                </span>
              </div>
            </div>

            {/* Sharp Architectural Photo Pair */}
            <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-stretch">
              <div className="col-span-5">
                <div className="relative h-full min-h-[340px] w-full overflow-hidden border border-border-subtle bg-slate-900">
                  <Image
                    src={siteConfig.media.heavyTransportPortrait}
                    alt="Transporte de carga pesada y maquinaria industrial en San Pedro Sula"
                    fill
                    sizes="(max-width: 1024px) 42vw, 22vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="col-span-7 flex flex-col gap-4">
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-border-subtle bg-slate-900">
                  <Image
                    src={siteConfig.media.heroForklift}
                    alt="Descarga industrial con montacargas Hyster en Honduras"
                    fill
                    sizes="(max-width: 1024px) 58vw, 30vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-border-subtle bg-slate-900">
                  <Image
                    src={siteConfig.media.projectCargoManeuver}
                    alt="Maniobra de carga sobredimensionada y project cargo"
                    fill
                    sizes="(max-width: 1024px) 58vw, 30vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Operational Process */}
      <section className="bg-surface-muted py-20 sm:py-24 border-y border-border-subtle">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-crimson">
              <span className="h-[2px] w-5 bg-brand-crimson" />
              <span>Metodología Operativa</span>
            </div>
            <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.025em] text-brand-charcoal sm:text-4xl">
              Cómo gestionamos cada embarque.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="border border-border-subtle bg-white p-6"
              >
                <p className="font-mono text-xs font-semibold text-brand-crimson">
                  {item.step} / 04
                </p>
                <h3 className="mt-4 text-base font-bold text-brand-charcoal">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitments */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-crimson">
                <span className="h-[2px] w-5 bg-brand-crimson" />
                <span>Nuestros Compromisos</span>
              </div>
              <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.025em] leading-tight text-brand-charcoal sm:text-4xl">
                Compromiso real en cada etapa de tu cadena logística.
              </h2>
              <Link
                href="/servicios"
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-crimson hover:text-brand-crimson-dark transition-colors"
              >
                Ver portafolio de servicios
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-x-10 gap-y-7 sm:grid-cols-2">
              {siteConfig.commitments.map((commitment) => (
                <div
                  key={commitment.id}
                  className="border-b border-border-subtle pb-5"
                >
                  <div className="flex items-center gap-2.5">
                    <ServiceIcon
                      name={commitment.icon}
                      className="h-4 w-4 text-brand-crimson shrink-0"
                    />
                    <h3 className="text-sm font-bold text-brand-charcoal">
                      {commitment.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                    {commitment.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Convierte a Grupo Kairos en tu Aliado Logístico 3PL"
        description="Evaluamos tus rutas de importación, exportación y distribución terrestre para optimizar costos y tiempos."
      />
    </>
  );
}
