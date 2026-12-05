"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, X } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-border-subtle">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
          onClick={() => setMobileOpen(false)}
        >
          <Image
            src={siteConfig.media.logo}
            alt="Grupo Kairos — Logística Integral 3PL"
            width={168}
            height={60}
            preload={true}
            className="h-12 w-auto object-contain"
          />
        </Link>

        {/* Centered Desktop Navigation */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 lg:gap-9"
        >
          {siteConfig.navigation.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-brand-crimson font-semibold"
                    : "text-brand-charcoal hover:text-brand-crimson"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-[22px] h-[2px] bg-brand-crimson" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Crimson WhatsApp Button (matches Canva header) */}
        <div className="hidden md:flex items-center">
          <a
            href={siteConfig.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-[2px] bg-brand-crimson px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-crimson-dark transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
          className="inline-flex md:hidden items-center justify-center p-2 text-brand-charcoal hover:bg-surface-muted transition-colors"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border-subtle bg-white px-4 pb-6 pt-4 shadow-lg">
          <nav aria-label="Navegación móvil" className="flex flex-col">
            {siteConfig.navigation.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`border-b border-border-subtle py-3.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? "text-brand-crimson"
                      : "text-brand-charcoal hover:text-brand-crimson"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-5 flex flex-col gap-3">
            <a
              href={siteConfig.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-[2px] bg-brand-crimson px-5 py-3 text-sm font-semibold text-white hover:bg-brand-crimson-dark transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
            <div className="flex flex-col gap-1 text-xs text-slate-600 pt-1">
              <span>{siteConfig.contact.address}</span>
              <a
                href={siteConfig.contact.phoneHref}
                className="hover:text-brand-crimson"
              >
                {siteConfig.contact.phoneDisplay}
              </a>
              <a
                href={siteConfig.contact.emailHref}
                className="hover:text-brand-crimson"
              >
                {siteConfig.contact.email}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
