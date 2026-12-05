import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";

function SocialIcon({
  network,
}: {
  network: "facebook" | "instagram" | "linkedin";
}) {
  switch (network) {
    case "facebook":
      return (
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="h-4 w-4 fill-current"
        >
          <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V21h3.3Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="h-4 w-4 fill-none stroke-current"
          strokeWidth="2"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle
            cx="17.5"
            cy="6.5"
            r="1"
            className="fill-current stroke-none"
          />
        </svg>
      );
    case "linkedin":
      return (
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="h-4 w-4 fill-current"
        >
          <path d="M6.9 8.6H3.6V19h3.3V8.6ZM5.2 3.3a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM20.4 12.8c0-3-1.6-4.5-3.9-4.5-1.8 0-2.6 1-3 1.7V8.6h-3.3c0 .9 0 10.4 0 10.4h3.3v-5.8c0-.3 0-.6.1-.8.2-.6.8-1.2 1.7-1.2 1.2 0 1.7.9 1.7 2.2V19h3.4v-6.2Z" />
        </svg>
      );
  }
}

const SOCIAL_LABELS: Record<"facebook" | "instagram" | "linkedin", string> = {
  facebook: "Facebook",
  instagram: "Instagram",
  linkedin: "LinkedIn",
};

export function Footer() {
  const activeSocials = (
    Object.entries(siteConfig.socials) as Array<
      ["facebook" | "instagram" | "linkedin", string]
    >
  ).filter(([, url]) => url.trim().length > 0);

  return (
    <footer className="bg-brand-charcoal-deep text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-4 space-y-5">
            <Link href="/" className="inline-block">
              <Image
                src={siteConfig.media.logo}
                alt="Grupo Kairos"
                width={150}
                height={54}
                className="h-12 w-auto object-contain brightness-0 invert"
              />
            </Link>
            <p className="text-xs leading-relaxed text-slate-400 max-w-xs">
              {siteConfig.description}
            </p>
            {activeSocials.length > 0 && (
              <div className="flex items-center gap-2.5 pt-1">
                {activeSocials.map(([network, url]) => (
                  <a
                    key={network}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${siteConfig.name} en ${SOCIAL_LABELS[network]}`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-white/15 bg-white/5 text-slate-200 hover:border-brand-crimson hover:bg-brand-crimson hover:text-white transition-colors"
                  >
                    <SocialIcon network={network} />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Navigation + Services */}
          <div className="md:col-span-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
              Navegación
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-xs text-slate-400">
              {siteConfig.navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="hover:text-white transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              {siteConfig.services.slice(0, 4).map((service) => (
                <Link
                  key={service.id}
                  href={`/servicios#${service.slug}`}
                  className="hover:text-white transition-colors"
                >
                  {service.title}
                </Link>
              ))}
            </div>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
              Contacto Directo
            </h3>
            <ul className="mt-4 space-y-3 text-xs text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-3.5 w-3.5 text-brand-crimson mt-0.5 shrink-0" />
                <span>{siteConfig.contact.address}</span>
              </li>
              <li>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-brand-crimson shrink-0" />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.emailHref}
                  className="flex items-center gap-2.5 hover:text-white transition-colors break-all"
                >
                  <Mail className="h-3.5 w-3.5 text-brand-crimson shrink-0" />
                  <span>{siteConfig.contact.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-[11px] text-slate-500 sm:flex-row sm:items-center">
          <p>© 2026 {siteConfig.name}. Todos los derechos reservados.</p>
          <a
            href="https://indevasa.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Indeva Websites
          </a>
        </div>
      </div>
    </footer>
  );
}
