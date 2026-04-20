import Link from "next/link";
import { connection } from "next/server";
import CatalogoClient from "@/components/catalogo/CatalogoClient";
import { getCatalogoData } from "@/services/catalogo.service";

export default async function CatalogoPage() {
  await connection();

  const { categories, products, error } = await getCatalogoData();

  if (error) {
    return (
      <main className="mx-auto max-w-5xl px-6 py-16">
        <h1 className="font-display mb-4 text-5xl font-light italic text-stone-900">
          Catálogo
        </h1>
        <p className="mb-6 text-sm text-rose-500">No se pudo cargar el catálogo.</p>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-400 transition-colors hover:text-rose-700"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 18l-6-6 6-6" />
          </svg>
          Volver al inicio
        </Link>
      </main>
    );
  }

  return (
    <div className="min-h-screen">

      {/* ── Cabecera ── */}
      <header className="relative overflow-hidden border-b border-rose-100/80 px-6 py-20">
        {/* Fondo atmosférico sutil */}
        <div className="absolute inset-0 bg-gradient-to-br from-rose-50/60 via-white/80 to-white/95" />
        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-rose-100/40 blur-3xl" />
        <div className="absolute -bottom-10 left-1/3 h-36 w-36 rounded-full bg-pink-50/50 blur-2xl" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-rose-200/60 to-transparent" />

        <div className="relative mx-auto max-w-5xl">
          {/* Breadcrumb */}
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-1.5 text-sm font-medium text-stone-400 transition-colors hover:text-rose-600"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
            Inicio
          </Link>

          {/* Ornamento + etiqueta */}
          <div className="flex items-center gap-3">
            <svg width="11" height="11" viewBox="0 0 20 20" fill="currentColor" className="shrink-0 text-rose-300" aria-hidden>
              <path d="M10 0 L13 7 L20 10 L13 13 L10 20 L7 13 L0 10 L7 7 Z" />
            </svg>
            <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-rose-500">
              D&apos;Modas J&amp;Y Cosmetics
            </span>
          </div>

          {/* Título */}
          <h1 className="font-display mt-2 text-5xl font-light italic text-stone-900 md:text-6xl">
            Catálogo
          </h1>

          {/* Subtítulo */}
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1">
            <p className="text-sm leading-relaxed text-stone-500">
              Nuestra colección completa, organizada por categorías.
            </p>
            {products.length > 0 && (
              <>
                <span className="h-px w-3 bg-rose-200" aria-hidden />
                <span className="text-xs text-stone-400">
                  {products.length} {products.length === 1 ? "producto" : "productos"}
                </span>
              </>
            )}
          </div>
        </div>
      </header>

      {/* ── Contenido ── */}
      <main className="mx-auto max-w-5xl px-6 py-14">
        <CatalogoClient categories={categories} products={products} />
      </main>

    </div>
  );
}
