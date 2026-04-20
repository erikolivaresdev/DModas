import Link from "next/link";
import { connection } from "next/server";
import ProductCard from "@/components/catalogo/ProductCard";
import {
  getFeaturedCategories,
  getFeaturedProducts,
} from "@/services/catalogo.service";

export default async function Home() {
  await connection();

  const [
    { products: featuredProducts, error },
    { categories: featuredCategories, error: categoriesError },
  ] = await Promise.all([getFeaturedProducts(4), getFeaturedCategories(6)]);

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden px-6 py-32 text-center md:py-48">

        {/* ── Fondo atmosférico ── */}
        <div className="absolute inset-0 bg-gradient-to-b from-rose-50/70 via-[#fdf8f5] to-[#fdf8f5]" />
        {/* Blob esquina superior derecha */}
        <div className="absolute -right-28 -top-28 h-[26rem] w-[26rem] rounded-full bg-rose-100/55 blur-3xl" />
        {/* Blob esquina inferior izquierda */}
        <div className="absolute -bottom-16 -left-20 h-72 w-72 rounded-full bg-pink-100/45 blur-3xl" />
        {/* Blob central suave */}
        <div className="absolute left-1/2 top-1/2 h-56 w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-rose-50/80 blur-2xl" />

        {/* ── Líneas decorativas bordes ── */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-rose-200 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-rose-100 to-transparent" />

        <div className="relative mx-auto max-w-3xl">

          {/* Ornamento */}
          <div className="mb-6 flex justify-center text-rose-300/80">
            <svg
              width="18"
              height="18"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden
            >
              <path d="M10 0 L13 7 L20 10 L13 13 L10 20 L7 13 L0 10 L7 7 Z" />
            </svg>
          </div>

          {/* Badge de marca */}
          <div className="mb-9 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-rose-200/90" />
            <span className="rounded-full border border-rose-200 bg-white/75 px-5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-rose-600 shadow-sm backdrop-blur-sm">
              D&apos;Modas J&amp;Y Cosmetics
            </span>
            <span className="h-px w-12 bg-rose-200/90" />
          </div>

          {/* Titular principal */}
          <h1 className="font-display mx-auto mb-8 max-w-3xl text-5xl font-light italic leading-[1.12] text-stone-900 md:text-6xl lg:text-[4.25rem]">
            Belleza y cuidado personal, al alcance de tu mano
          </h1>

          {/* Divisor ornamental */}
          <div className="mx-auto mb-8 flex items-center justify-center gap-2.5">
            <span className="h-px w-10 bg-rose-200" />
            <span className="h-[3px] w-[3px] rounded-full bg-rose-300" />
            <span className="h-px w-10 bg-rose-200" />
          </div>

          {/* Texto de apoyo */}
          <p className="mx-auto mb-10 max-w-sm text-[0.95rem] leading-loose text-stone-500">
            Descubre nuestro catálogo de productos organizados por categorías
            para que encuentres lo que buscas de forma fácil y rápida.
          </p>

          {/* Botones */}
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/catalogo"
              className="rounded-full bg-rose-600 px-8 py-3.5 text-sm font-medium tracking-wide text-white shadow-[0_4px_20px_-4px_rgba(220,38,80,0.45)] transition-all hover:bg-rose-700 hover:shadow-[0_6px_26px_-4px_rgba(220,38,80,0.52)]"
            >
              Ver catálogo
            </Link>
            <Link
              href="/contacto"
              className="rounded-full border border-rose-200 bg-white px-8 py-3.5 text-sm font-medium tracking-wide text-stone-600 shadow-sm transition-all hover:border-rose-300 hover:text-rose-700"
            >
              Contacto
            </Link>
          </div>

        </div>
      </section>

      {/* ── Productos destacados ─────────────────────────────────────── */}
      <section className="border-b border-rose-100/80 bg-white/40 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <div className="mb-5 flex items-center justify-center gap-5">
              <span className="h-px w-8 bg-rose-200" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-rose-500">
                Guía de compra
              </span>
              <span className="h-px w-8 bg-rose-200" />
            </div>
            <h2 className="font-display text-4xl font-light italic text-stone-900 md:text-5xl">
              Explora por categorías
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-stone-500">
              Encuentra más rápido lo que necesitas y navega el catálogo por
              tipo de producto.
            </p>
          </div>

          {categoriesError ? (
            <p className="text-center text-sm text-stone-500">
              No se pudieron cargar las categorías.
            </p>
          ) : featuredCategories.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {featuredCategories.map((category) => (
                <Link
                  key={category.id}
                  href="/catalogo"
                  className="group rounded-2xl border border-rose-100/80 bg-white/80 p-6 shadow-sm transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-1 hover:border-rose-200 hover:shadow-md"
                >
                  <div className="mb-5 flex items-center gap-3">
                    <span className="h-[3px] w-[3px] rounded-full bg-rose-400" />
                    <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-rose-500">
                      Categoría
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-light italic text-stone-900 transition-colors group-hover:text-rose-700">
                    {category.name}
                  </h3>
                  {category.description ? (
                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-stone-500">
                      {category.description}
                    </p>
                  ) : (
                    <p className="mt-3 text-sm leading-relaxed text-stone-500">
                      Descubre productos seleccionados para esta categoría.
                    </p>
                  )}
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-rose-700 transition-transform duration-200 group-hover:translate-x-0.5">
                    Explorar
                    <span aria-hidden>→</span>
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-center text-sm text-stone-500">
              Pronto añadiremos categorías al catálogo.
            </p>
          )}
        </div>
      </section>

      <section className="mx-auto w-full max-w-5xl px-6 py-28">
        <div className="mb-14 text-center">
          <div className="mb-5 flex items-center justify-center gap-5">
            <span className="h-px w-8 bg-rose-200" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-rose-500">
              Selección especial
            </span>
            <span className="h-px w-8 bg-rose-200" />
          </div>
          <h2 className="font-display text-4xl font-light italic text-stone-900 md:text-5xl">
            Productos destacados
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-stone-500">
            Una selección de nuestros productos más populares.
          </p>
        </div>

        {error ? (
          <p className="text-center text-sm text-stone-500">
            No se pudieron cargar los productos destacados.
          </p>
        ) : featuredProducts.length > 0 ? (
          <>
            <ul className="mx-auto grid grid-cols-2 items-stretch justify-center gap-6 sm:[grid-template-columns:repeat(auto-fit,minmax(220px,260px))]">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </ul>
            <div className="mt-14 text-center">
              <Link
                href="/catalogo"
                className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white/80 px-7 py-3 text-sm font-medium text-stone-600 shadow-sm transition-all duration-200 hover:border-rose-300 hover:text-rose-700"
              >
                Ver todos los productos
                <span aria-hidden className="text-rose-400">→</span>
              </Link>
            </div>
          </>
        ) : (
          <p className="text-center text-sm text-stone-500">
            Pronto añadiremos productos destacados.
          </p>
        )}
      </section>

      {/* ── Sobre nosotros ───────────────────────────────────────────── */}
      <section className="border-y border-rose-100/80 bg-white/60 px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <div className="grid items-center gap-10 md:grid-cols-[1fr_2fr]">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-6 bg-rose-300" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-rose-500">
                  Quiénes somos
                </span>
              </div>
              <h2 className="font-display text-4xl font-light italic leading-tight text-stone-900 md:text-5xl">
                Sobre nosotros
              </h2>
            </div>

            <p className="text-base leading-loose text-stone-600">
              Esta web funciona como catálogo digital de D&apos;Modas J&amp;Y Cosmetics.
              Aquí encontrarás nuestros productos organizados por categorías, con toda
              la información necesaria para que puedas decidir con tranquilidad y
              contactarnos fácilmente cuando estés lista.
            </p>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────── */}
      <section className="bg-rose-950 px-6 py-24 text-center">
        <div className="mx-auto max-w-2xl">
          <div className="mb-6 flex items-center justify-center gap-5">
            <span className="h-px w-8 bg-rose-800" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-rose-400">
              Todo en un solo lugar
            </span>
            <span className="h-px w-8 bg-rose-800" />
          </div>
          <h2 className="font-display mb-5 text-4xl font-light italic text-white md:text-5xl">
            Explora nuestro catálogo completo
          </h2>
          <p className="mb-10 text-sm leading-loose text-rose-200/60">
            Navega por categorías y descubre todos los productos disponibles.
          </p>
          <Link
            href="/catalogo"
            className="inline-block rounded-full border border-rose-600 bg-rose-600 px-8 py-3.5 text-sm font-medium tracking-wide text-white transition-all duration-200 hover:bg-rose-700 hover:border-rose-700 hover:shadow-[0_4px_20px_-4px_rgba(220,38,80,0.5)]"
          >
            Ver catálogo
          </Link>
        </div>
      </section>
    </>
  );
}
