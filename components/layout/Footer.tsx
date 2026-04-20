"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="mt-auto border-t border-rose-100/80 bg-white/70 px-6 py-16">
      <div className="mx-auto max-w-5xl">

        {/* ── Columnas ── */}
        <div className="mb-12 grid gap-10 sm:grid-cols-3">

          {/* Marca */}
          <div>
            <div className="mb-1 flex items-center gap-2">
              <svg
                width="10"
                height="10"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="shrink-0 text-rose-300"
                aria-hidden
              >
                <path d="M10 0 L13 7 L20 10 L13 13 L10 20 L7 13 L0 10 L7 7 Z" />
              </svg>
              <p className="font-display text-[1.3rem] font-light italic text-stone-900">
                D&apos;Modas
              </p>
            </div>
            <p className="mb-4 pl-4 text-[9px] font-semibold uppercase tracking-[0.22em] text-rose-400">
              J&amp;Y Cosmetics
            </p>
            <p className="text-sm leading-relaxed text-stone-500">
              Belleza y cuidado personal al alcance de todas.
            </p>
          </div>

          {/* Navegación */}
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-4 shrink-0 bg-rose-200" aria-hidden />
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-rose-500">
                Navegar
              </p>
            </div>
            <nav className="flex flex-col gap-2.5">
              {[
                { href: "/", label: "Inicio" },
                { href: "/catalogo", label: "Catálogo" },
                { href: "/contacto", label: "Contacto" },
              ].map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="group inline-flex items-center gap-2 text-sm text-stone-500 transition-colors hover:text-rose-700"
                >
                  <span
                    className="h-px w-3 shrink-0 bg-rose-200 transition-all duration-200 group-hover:w-4 group-hover:bg-rose-400"
                    aria-hidden
                  />
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Redes */}
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-4 shrink-0 bg-rose-200" aria-hidden />
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-rose-500">
                Síguenos
              </p>
            </div>
            <a
              href="https://instagram.com/d.modas_j.y"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border border-rose-100 bg-rose-50/60 px-4 py-2 text-sm text-stone-600 transition-all duration-200 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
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

        {/* ── Copyright ── */}
        <div className="relative pt-8">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-rose-200/60 to-transparent" />
          <div className="flex items-center justify-center gap-5">
            <span className="h-px w-8 bg-rose-100" aria-hidden />
            <p className="text-xs text-stone-400">
              © {new Date().getFullYear()} D&apos;Modas J&amp;Y Cosmetics
            </p>
            <span className="h-px w-8 bg-rose-100" aria-hidden />
          </div>
        </div>

      </div>
    </footer>
  );
}
