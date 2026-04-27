import Link from "next/link";
import { connection } from "next/server";
import CatalogoClient from "@/components/catalogo/CatalogoClient";
import { getCatalogoData } from "@/services/catalogo.service";

export default async function CatalogoPage() {
  await connection();

  const { categories, products, error } = await getCatalogoData();

  if (error) {
    return (
      <main className="mx-auto max-w-5xl px-6 py-16 pt-[calc(68px+4rem)]">
        <h1 className="font-display mb-4 text-[clamp(40px,5vw,64px)] font-light text-warm">
          Catálogo
        </h1>
        <p className="mb-6 text-[14px] text-accent">No se pudo cargar el catálogo.</p>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted-rose transition-colors hover:text-accent"
        >
          ← Volver al inicio
        </Link>
      </main>
    );
  }

  return (
    <div className="min-h-screen pt-[68px]">

      {/* ── Cabecera ── */}
      <header className="relative overflow-hidden border-b border-warm/8 px-6 py-16 md:px-16 lg:px-20">
        <div className="absolute inset-0 bg-gradient-to-br from-blush via-cream to-cream" />
        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/8 blur-3xl" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

        <div className="relative mx-auto max-w-5xl">
          <div className="mb-4 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-muted-rose">
            <span className="h-px w-8 bg-muted-rose" />
            D&apos;Modas J&amp;Y Cosmetics
          </div>
          <h1 className="font-display text-[clamp(40px,5vw,64px)] font-light text-warm">
            Catálogo
          </h1>
          {products.length > 0 && (
            <p className="mt-3 text-[15px] text-warm-light">
              {products.length} {products.length === 1 ? "producto disponible" : "productos disponibles"}
            </p>
          )}
        </div>
      </header>

      {/* ── Contenido ── */}
      <main className="mx-auto max-w-5xl px-6 py-12 md:px-8">
        <CatalogoClient categories={categories} products={products} />
      </main>

    </div>
  );
}
