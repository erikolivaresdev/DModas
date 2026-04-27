"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/catalogo", label: "Catálogo" },
  { href: "/contacto", label: "Contacto" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  if (pathname.startsWith("/admin")) return null;

  function active(href: string) {
    return href === "/" ? pathname === "/" : pathname.startsWith(href);
  }

  const isHome = pathname === "/";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 flex h-[68px] items-center justify-between px-6 transition-all duration-300 md:px-16 lg:px-20 ${
          scrolled || !isHome
            ? "border-b border-[#d9a8a0]/20 bg-[#fdf8f4]/92 shadow-sm backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        {/* Logo */}
        <Link
          href="/"
          className="flex cursor-pointer flex-col leading-none"
        >
          <span className="font-display text-[1.35rem] font-medium tracking-[0.02em] text-warm transition-colors hover:text-accent">
            D&apos;Modas
          </span>
          <span className="text-[8.5px] font-semibold uppercase tracking-[0.18em] text-muted-rose">
            J&amp;Y Cosmetics
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-9 sm:flex" aria-label="Navegación principal">
          {links.map((link) => {
            const isActive = active(link.href);
            return (
              <button
                key={link.href}
                onClick={() => (window.location.href = link.href)}
                className={`relative pb-0.5 text-[13px] font-semibold uppercase tracking-[0.08em] transition-colors duration-150 ${
                  isActive ? "text-accent" : "text-warm hover:text-accent"
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-0.5 left-0 right-0 h-[1.5px] rounded-full bg-accent transition-opacity duration-200 ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                />
              </button>
            );
          })}
          <Link
            href="/contacto"
            className="rounded-[18px] bg-accent px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.04em] text-white transition-all duration-200 hover:bg-accent/85 hover:shadow-[0_6px_20px_rgba(201,123,132,0.4)]"
          >
            Consultar
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          className="flex flex-col gap-[5px] p-1 sm:hidden"
        >
          <span className={`block h-[1.5px] w-[22px] rounded-sm bg-warm transition-all duration-300 ${open ? "translate-y-[6.5px] rotate-45" : ""}`} />
          <span className={`block h-[1.5px] w-[22px] rounded-sm bg-warm transition-all duration-300 ${open ? "opacity-0" : ""}`} />
          <span className={`block h-[1.5px] w-[22px] rounded-sm bg-warm transition-all duration-300 ${open ? "-translate-y-[6.5px] -rotate-45" : ""}`} />
        </button>
      </header>

      {/* Mobile full-screen overlay */}
      <div
        className={`fixed inset-0 top-[68px] z-40 flex flex-col items-center justify-center gap-8 bg-[#fdf8f4]/98 backdrop-blur-md transition-all duration-300 sm:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            className={`font-display text-[2.25rem] font-light transition-colors duration-150 ${
              active(link.href) ? "text-accent" : "text-warm hover:text-accent"
            }`}
          >
            {link.label}
          </Link>
        ))}
        <Link
          href="/contacto"
          onClick={() => setOpen(false)}
          className="mt-4 rounded-[18px] bg-accent px-8 py-3 text-[13px] font-semibold uppercase tracking-[0.06em] text-white"
        >
          Consultar
        </Link>
      </div>
    </>
  );
}
