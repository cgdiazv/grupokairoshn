import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import { ServiceIcon, type SiteIconName } from "@/components/ServiceIcon";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `${siteConfig.name} | ${siteConfig.tagline}`,
  description: siteConfig.description,
  keywords: siteConfig.seo.keywords,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: "/",
    images: [
      {
        url: siteConfig.seo.ogImage,
        width: 1408,
        height: 768,
        alt: `${siteConfig.name} — ${siteConfig.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [siteConfig.seo.ogImage],
  },
};

const COVERAGE_CARDS: Array<{
  title: string;
  icon: SiteIconName;
  href: string;
  image: string;
}> = [
  {
    title: "Marítimo FCL y LCL",
    icon: "Ship",
    href: "/servicios#transporte-maritimo",
    image: siteConfig.media.heroBackground,
  },
  {
    title: "Aéreo y Carga Urgente",
    icon: "Plane",
    href: "/servicios#transporte-aereo",
    image: siteConfig.media.modalityAir,
  },
  {
    title: "Terrestre FTL y LTL",
    icon: "Truck",
    href: "/servicios#transporte-terrestre",
    image: siteConfig.media.modalityLand,
  },
  {
    title: "Gestión Aduanera",
    icon: "FileCheck2",
    href: "/servicios#gestion-aduanera",
    image: siteConfig.media.modalityCustoms,
  },
  {
    title: "Seguros y Maquinaria",
    icon: "ShieldCheck",
    href: "/servicios#seguros-de-carga",
    image: siteConfig.media.modalityInsurance,
  },
];

const FIELD_GALLERY = [
  {
    src: siteConfig.media.heroForklift,
    alt: "Descarga y manejo de maquinaria industrial con montacargas Hyster coordinada por Grupo Kairos en Honduras",
    title: "Descarga y manejo industrial",
    caption: "Coordinación en sitio con montacargas de alta capacidad.",
  },
  {
    src: siteConfig.media.projectCargoManeuver,
    alt: "Maniobra de carga sobredimensionada y embalaje industrial sobre plataforma en Honduras",
    title: "Carga sobredimensionada",
    caption: "Embalaje especializado, plataforma y aseguramiento de carga.",
  },
  {
    src: siteConfig.media.heavyTransportPortrait,
    alt: "Transporte terrestre de carga pesada y maquinaria industrial en San Pedro Sula por Grupo Kairos",
    title: "Transporte terrestre en Honduras",
    caption: "Traslado dedicado desde puertos y origen hasta destino final.",
  },
] as const;

export default function HomePage() {
  const integratedService = siteConfig.services.find(
    (s) => s.id === "logistica-integral"
  );

  return (
    <>
      {/* 1. Hero Section (Dark Matte Charcoal with Subtle Logistics Photo Background) */}
      <section className="relative overflow-hidden bg-brand-charcoal text-white">
        <Image
          src={siteConfig.media.heroBackground}
          alt=""
          aria-hidden="true"
          fill
          preload={true}
          sizes="100vw"
          className="object-cover object-center opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-brand-charcoal via-brand-charcoal/85 to-brand-charcoal/55"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="max-w-4xl">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-300">
              <span className="h-[2px] w-5 bg-white/60" />
              <span>Grupo Kairos · Honduras</span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-[-0.03em] leading-[1.06] text-white sm:text-5xl lg:text-[3.75rem]">
              Soluciones en Logística Integral y Transporte 3PL
            </h1>

            <p className="mt-5 text-lg font-semibold leading-snug text-white/95 sm:text-xl">
              Transporte Marítimo, Aéreo, Terrestre y Gestión Aduanera desde
              Honduras
            </p>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              En {siteConfig.name} coordinamos importaciones, exportaciones,
              logística puerta a puerta y seguros de carga, optimizando costos,
              tiempos de tránsito y cada etapa de tu operación.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contacto"
                className="inline-flex items-center justify-center gap-2 rounded-[2px] bg-brand-crimson px-6 py-3.5 text-sm font-semibold text-white hover:bg-brand-crimson-dark transition-colors"
              >
                Cotizar Operación
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href="#servicios"
                className="inline-flex items-center justify-center gap-2 rounded-[2px] border border-white/25 bg-brand-charcoal/40 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                Explorar Servicios
                <ArrowDown className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Hero Architectural Strip */}
        <div className="relative z-10 border-t border-white/10 bg-brand-charcoal/60 backdrop-blur-[2px]">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-[11px] font-medium tracking-wide text-slate-300 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <span>{siteConfig.contact.address}</span>
            <span>Marítimo · Aéreo · Terrestre · Gestión Aduanera</span>
            <span>Importaciones, Exportaciones y Logística 3PL</span>
          </div>
        </div>
      </section>

      {/* 2. Core 3PL Services Open Editorial 3x2 Grid */}
      <section id="servicios" className="scroll-mt-20 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-crimson">
                <span className="h-[2px] w-5 bg-brand-crimson" />
                <span>Nuestros Servicios</span>
              </div>
              <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.025em] leading-tight text-brand-charcoal sm:text-4xl">
                Soluciones para operaciones que requieren precisión.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-slate-600">
                Conectamos tu negocio con los principales mercados del mundo
                mediante transporte marítimo, aéreo y terrestre, respaldo
                aduanero y cobertura de carga bajo un solo aliado estratégico.
              </p>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {siteConfig.services.map((service, index) => (
              <article
                key={service.id}
                className="group flex flex-col justify-between border-b border-border-subtle pb-8"
              >
                <div>
                  <Link
                    href={`/servicios#${service.slug}`}
                    className="relative block aspect-[16/10] w-full overflow-hidden border border-border-subtle bg-brand-charcoal"
                  >
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-charcoal/30 via-transparent to-transparent"
                    />
                  </Link>

                  <p className="mt-5 font-mono text-xs font-semibold text-brand-crimson">
                    {String(index + 1).padStart(2, "0")} /{" "}
                    {String(siteConfig.services.length).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2.5 text-xl font-bold tracking-tight text-brand-charcoal">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-4">
                  <Link
                    href={`/contacto?servicio=${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-crimson hover:text-brand-crimson-dark transition-colors"
                  >
                    Cotizar servicio
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href={`/servicios#${service.slug}`}
                    className="text-xs font-medium text-slate-500 hover:text-brand-charcoal transition-colors"
                  >
                    Ver alcances →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Dark Showcase Band (Logística Integral 3PL) */}
      <section className="bg-brand-charcoal text-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                <span className="h-[2px] w-5 bg-white/50" />
                <span>Operación Puerta a Puerta</span>
              </div>

              <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.025em] leading-tight text-white sm:text-4xl">
                {integratedService?.title ?? "Logística integral (3PL)"}
              </h2>

              <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                {integratedService?.description[0]}{" "}
                {integratedService?.description[1]}
              </p>

              <div className="mt-8">
                <Link
                  href="/contacto?servicio=logistica-integral"
                  className="inline-flex items-center gap-2 rounded-[2px] bg-brand-crimson px-6 py-3.5 text-sm font-semibold text-white hover:bg-brand-crimson-dark transition-colors"
                >
                  Solicitar Cotización 3PL
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Framed Multimodal 3PL Showcase Image */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                <Image
                  src={siteConfig.media.integratedLogistics}
                  alt="Centro logístico multimodal 3PL con contenedores, transporte terrestre y carga aérea"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 left-3 z-10 h-7 w-7 border-t-2 border-l-2 border-brand-crimson"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 bottom-3 z-10 h-7 w-7 border-r-2 border-b-2 border-brand-crimson"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Modalidades y Cobertura (Light Gray Band with 5 Crisp White Cards) */}
      <section className="bg-surface-muted py-20 sm:py-24 border-y border-border-subtle">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-crimson">
              <span className="h-[2px] w-5 bg-brand-crimson" />
              <span>Cobertura Logística</span>
            </div>
            <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.025em] text-brand-charcoal sm:text-4xl">
              Modalidades que Coordinamos
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Integramos transporte nacional e internacional, gestión documental
              y aseguramiento adaptados a los requerimientos de cada embarque.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {COVERAGE_CARDS.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="group relative flex min-h-[168px] flex-col justify-between overflow-hidden border border-border-subtle bg-white p-6 transition-colors hover:border-brand-crimson"
              >
                <Image
                  src={card.image}
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                  className="object-cover grayscale opacity-20 transition-all duration-500 group-hover:scale-[1.04] group-hover:opacity-30"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-white/95 via-white/70 to-white/40"
                />
                <ServiceIcon
                  name={card.icon}
                  className="relative z-10 h-5 w-5 text-brand-crimson"
                />
                <span className="relative z-10 mt-10 text-sm font-bold leading-snug text-brand-charcoal group-hover:text-brand-crimson transition-colors">
                  {card.title}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Nuestros Compromisos (Editorial Header + Large Brand Emblem + Clean Bento Grid) */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-crimson">
                <span className="h-[2px] w-5 bg-brand-crimson" />
                <span>Nuestros Compromisos</span>
              </div>
              <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.025em] leading-tight text-brand-charcoal sm:text-4xl">
                Un aliado para la logística que exige más.
              </h2>
              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                En {siteConfig.name} acompañamos cada embarque de principio a
                fin, conectando proveedores, agentes internacionales,
                transportistas y aliados aduaneros con comunicación clara y
                enfoque en resultados.
              </p>
              <Link
                href="/nuestra-empresa"
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-crimson hover:text-brand-crimson-dark transition-colors"
              >
                Conocer nuestra empresa
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <Image
                src={siteConfig.media.logo}
                alt={`${siteConfig.name} — ${siteConfig.tagline}`}
                width={1280}
                height={975}
                sizes="(max-width: 640px) 224px, (max-width: 1024px) 256px, 288px"
                className="h-auto w-56 object-contain sm:w-64 lg:w-72"
              />
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {siteConfig.commitments.map((commitment, index) => {
              const spanClass =
                index < 3
                  ? "lg:col-span-2"
                  : index === 3
                    ? "lg:col-span-3"
                    : "sm:col-span-2 lg:col-span-3";

              return (
                <div
                  key={commitment.id}
                  className={`bg-surface-muted p-6 sm:p-7 ${spanClass}`}
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center bg-white text-brand-crimson">
                    <ServiceIcon name={commitment.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-brand-charcoal">
                    {commitment.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {commitment.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Real Operations Gallery ("El trabajo real habla por sí mismo.") */}
      <section className="bg-white py-20 sm:py-24 border-t border-border-subtle">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-crimson">
              <span className="h-[2px] w-5 bg-brand-crimson" />
              <span>Operaciones en Campo</span>
            </div>
            <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.025em] text-brand-charcoal sm:text-4xl">
              El trabajo real habla por sí mismo.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Registro fotográfico real de maniobras, descarga y transporte
              coordinados por {siteConfig.name} en Honduras.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {FIELD_GALLERY.map((photo) => (
              <figure
                key={photo.src}
                className="group overflow-hidden border border-border-subtle bg-surface-muted"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="border-t border-border-subtle bg-surface-muted p-5">
                  <h3 className="text-sm font-bold text-brand-charcoal">
                    {photo.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {photo.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Full-Bleed Solid Crimson CTA Band */}
      <CtaBanner
        title="Cotizaciones a la Medida para tu Operación"
        description="Optimizamos costos, rutas y tiempos de tránsito para tus importaciones, exportaciones y transporte nacional."
        primaryHref="/contacto"
        primaryLabel="Solicitar Cotización"
      />
    </>
  );
}
