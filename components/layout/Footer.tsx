"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="mt-auto border-t border-warm/8 bg-cream px-6 py-16 md:px-16 lg:px-20">
      <div className="mx-auto max-w-5xl">

        <div className="mb-12 grid gap-10 sm:grid-cols-3">

          {/* Brand */}
          <div>
            <div className="font-display mb-1 text-[24px] font-medium text-warm">
              D&apos;Modas
            </div>
            <div className="mb-4 text-[9px] font-semibold uppercase tracking-[0.18em] text-muted-rose">
              J&amp;Y Cosmetics
            </div>
            <p className="text-[13px] leading-relaxed text-warm-light">
              Belleza y cuidado personal al alcance de todas.
            </p>
          </div>

          {/* Nav */}
          <div>
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-rose">
              Navegar
            </p>
            <nav className="flex flex-col gap-2.5">
              {[
                { href: "/", label: "Inicio" },
                { href: "/catalogo", label: "Catálogo" },
                { href: "/contacto", label: "Contacto" },
              ].map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="group inline-flex items-center gap-2 text-[14px] text-warm-light transition-colors hover:text-accent"
                >
                  <span className="h-px w-3 shrink-0 bg-muted-rose/50 transition-all duration-200 group-hover:w-4 group-hover:bg-accent" />
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Social */}
          <div>
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-rose">
              Síguenos
            </p>
            <a
              href="https://instagram.com/d.modas_j.y"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border border-blush bg-blush/60 px-4 py-2 text-[14px] text-warm-light transition-all duration-200 hover:border-accent/30 hover:text-accent"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-3.5 w-3.5 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
              </svg>
              @d.modas_j.y
            </a>
          </div>

        </div>

        {/* Copyright */}
        <div className="relative pt-8">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
          <p className="text-center text-[12px] text-muted-rose">
            © {new Date().getFullYear()} D&apos;Modas J&amp;Y Cosmetics
          </p>
        </div>

      </div>
    </footer>
  );
}
