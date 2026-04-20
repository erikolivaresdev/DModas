"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/catalogo", label: "Catálogo" },
  { href: "/contacto", label: "Contacto" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  if (pathname.startsWith("/admin")) return null;

  function active(href: string) {
    return href === "/" ? pathname === "/" : pathname.startsWith(href);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-rose-100/80 bg-white/95 backdrop-blur-md">

      {/* ── Barra principal ── */}
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">

        {/* Marca */}
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="group flex items-center gap-2.5 leading-none"
        >
          {/* Ornamento */}
          <svg
            width="10"
            height="10"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="shrink-0 text-rose-300 transition-colors group-hover:text-rose-500"
            aria-hidden
          >
            <path d="M10 0 L13 7 L20 10 L13 13 L10 20 L7 13 L0 10 L7 7 Z" />
          </svg>

          {/* Texto de marca */}
          <div className="flex flex-col leading-none">
            <span className="font-display text-[1.3rem] font-light italic tracking-wide text-stone-900 transition-colors group-hover:text-rose-700">
              D&apos;Modas
            </span>
            <span className="text-[8.5px] font-semibold uppercase tracking-[0.22em] text-rose-400 transition-colors group-hover:text-rose-600">
              J&amp;Y Cosmetics
            </span>
          </div>
        </Link>

        {/* Navegación escritorio */}
        <nav className="hidden items-center gap-8 sm:flex" aria-label="Navegación principal">
          {links.map((link) => {
            const isActive = active(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-1 text-sm tracking-[0.03em] transition-colors duration-150 ${
                  isActive
                    ? "font-medium text-rose-700"
                    : "text-stone-500 hover:text-stone-900"
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute -bottom-0.5 left-0 right-0 h-0.5 rounded-full bg-rose-400/80" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Hamburguesa móvil */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          className="rounded-lg p-2 text-stone-500 transition-colors hover:bg-rose-50 hover:text-rose-700 sm:hidden"
        >
          {open ? (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* ── Menú móvil ── */}
      <div
        className={`overflow-hidden transition-all duration-300 sm:hidden ${
          open ? "max-h-52 border-t border-rose-100/80" : "max-h-0"
        }`}
      >
        <nav
          className="flex flex-col px-4 py-2"
          aria-label="Navegación móvil"
        >
          {links.map((link) => {
            const isActive = active(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`border-l-2 rounded-r-lg py-3 pl-3 pr-3 text-sm transition-colors duration-150 ${
                  isActive
                    ? "border-rose-400 bg-rose-50 font-medium text-rose-700"
                    : "border-transparent text-stone-600 hover:bg-rose-50/60 hover:text-stone-900"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>

    </header>
  );
}
