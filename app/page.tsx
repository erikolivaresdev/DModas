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

  const stats = [
    { num: featuredProducts.length > 0 ? "+" : "•", label: "Productos" },
    { num: featuredCategories.length > 0 ? String(featuredCategories.length) : "4", label: "Categorías" },
    { num: "100%", label: "Cuidado personal" },
  ];

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="relative flex min-h-screen items-center overflow-hidden px-6 pb-16 pt-[100px] md:px-16 lg:px-20">

        {/* Background gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 60% 40%, rgba(232,168,124,0.18) 0%, transparent 70%), radial-gradient(ellipse 60% 80% at 20% 80%, rgba(201,123,132,0.1) 0%, transparent 60%), #fdf8f4",
          }}
        />

        {/* Decorative circles (desktop only) */}
        <div className="absolute -right-[5%] top-[10%] hidden h-[420px] w-[420px] rounded-full border border-accent/20 bg-accent/5 md:block" />
        <div className="absolute right-[8%] top-[20%] hidden h-[260px] w-[260px] rounded-full border border-peach/30 bg-peach/15 md:block" />
        <div className="absolute -left-[3%] bottom-[5%] hidden h-[200px] w-[200px] rounded-full border border-accent/15 bg-accent/8 md:block" />

        <div className="relative z-10 max-w-[700px]">
          {/* Section label */}
          <div className="mb-7 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-muted-rose">
            <span className="h-px w-8 bg-muted-rose" />
            D&apos;Modas J&amp;Y Cosmetics
          </div>

          {/* Headline */}
          <h1 className="font-display mb-7 text-[clamp(48px,7vw,88px)] font-light leading-[1.12] text-warm">
            Belleza al alcance{" "}
            <em className="italic text-accent not-italic" style={{ fontStyle: "italic" }}>
              de tu mano
            </em>
          </h1>

          {/* Description */}
          <p className="mb-10 max-w-[480px] text-[17px] leading-[1.7] text-warm-light">
            Descubre productos de cuidado personal seleccionados para ti.
            Encuentra lo que buscas de forma fácil y rápida.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-3">
            <Link
              href="/catalogo"
              className="inline-flex items-center gap-2 rounded-[18px] bg-accent px-7 py-3.5 text-[14px] font-semibold uppercase tracking-[0.04em] text-white transition-all duration-200 hover:bg-accent/85 hover:shadow-[0_6px_20px_rgba(201,123,132,0.4)] hover:-translate-y-px"
            >
              Explorar catálogo
            </Link>
            <Link
              href="/contacto"
              className="inline-flex items-center gap-2 rounded-[18px] border-[1.5px] border-accent px-7 py-3.5 text-[14px] font-semibold uppercase tracking-[0.04em] text-accent transition-all duration-200 hover:bg-accent hover:text-white hover:-translate-y-px"
            >
              Contactar
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-14 flex flex-wrap gap-10">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-display text-[2.4rem] font-light leading-none text-accent">
                  {s.num}
                </div>
                <div className="mt-1 text-[12px] font-medium uppercase tracking-[0.08em] text-muted-rose">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Categorías ───────────────────────────────────────────────── */}
      <section className="bg-white px-6 py-[clamp(60px,8vw,100px)] md:px-16 lg:px-20">
        <div className="mb-12">
          <div className="mb-4 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-muted-rose">
            <span className="h-px w-8 bg-muted-rose" />
            Guía de compra
          </div>
          <h2 className="font-display text-[clamp(32px,4vw,52px)] font-light text-warm">
            Explora por categorías
          </h2>
        </div>

        {categoriesError || featuredCategories.length === 0 ? (
          <p className="text-sm text-warm-light">Cargando categorías…</p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredCategories.slice(0, 4).map((cat) => (
              <Link
                key={cat.id}
                href="/catalogo"
                className="group rounded-[18px] border-[1.5px] border-blush bg-blush p-8 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:bg-accent hover:shadow-[0_12px_32px_rgba(201,123,132,0.2)]"
              >
                <div className="mb-4 h-[3px] w-[3px] rounded-full bg-accent transition-colors duration-300 group-hover:bg-white/80" />
                <h3 className="font-display mb-2 text-[22px] font-medium text-warm transition-colors duration-300 group-hover:text-white">
                  {cat.name}
                </h3>
                {cat.description && (
                  <p className="mb-5 text-[13px] leading-[1.5] text-warm-light transition-colors duration-300 group-hover:text-white/80">
                    {cat.description}
                  </p>
                )}
                <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-accent transition-colors duration-300 group-hover:text-white/90">
                  Explorar →
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* ── Productos destacados ─────────────────────────────────────── */}
      <section className="bg-blush px-6 py-[clamp(60px,8vw,100px)] md:px-16 lg:px-20">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mb-4 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-muted-rose">
              <span className="h-px w-8 bg-muted-rose" />
              Selección especial
            </div>
            <h2 className="font-display text-[clamp(32px,4vw,52px)] font-light text-warm">
              Productos destacados
            </h2>
          </div>
          <Link
            href="/catalogo"
            className="rounded-[18px] border-[1.5px] border-accent px-6 py-3 text-[13px] font-semibold uppercase tracking-[0.04em] text-accent transition-all duration-200 hover:bg-accent hover:text-white"
          >
            Ver todos →
          </Link>
        </div>

        {error ? (
          <p className="text-sm text-warm-light">No se pudieron cargar los productos.</p>
        ) : featuredProducts.length > 0 ? (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </ul>
        ) : (
          <p className="text-sm text-warm-light">Próximamente añadiremos productos destacados.</p>
        )}
      </section>

      {/* ── Sobre nosotros ───────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden px-6 py-[clamp(60px,8vw,100px)] text-white md:px-16 lg:px-20"
        style={{ background: "linear-gradient(135deg, #3d2c26 0%, #5a3f38 100%)" }}
      >
        <div className="absolute -right-20 -top-20 h-[400px] w-[400px] rounded-full bg-white/4 pointer-events-none" />
        <div className="relative z-10 max-w-[680px]">
          <div className="mb-6 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-white/40">
            <span className="h-px w-8 bg-white/30" />
            Quiénes somos
          </div>
          <h2 className="font-display mb-6 text-[clamp(32px,4vw,52px)] font-light text-white">
            Sobre nosotros
          </h2>
          <p className="mb-10 max-w-[560px] text-[16px] leading-[1.8] text-white/72">
            Esta web funciona como catálogo digital de D&apos;Modas J&amp;Y Cosmetics.
            Aquí encontrarás nuestros productos organizados por categorías, con toda la
            información necesaria para que puedas decidir con tranquilidad y contactarnos
            fácilmente cuando estés lista.
          </p>
          <Link
            href="/catalogo"
            className="inline-flex items-center gap-2 rounded-[18px] bg-accent px-7 py-3.5 text-[14px] font-semibold uppercase tracking-[0.04em] text-white transition-all duration-200 hover:bg-accent/85 hover:shadow-[0_6px_20px_rgba(201,123,132,0.4)]"
          >
            Explorar catálogo
          </Link>
        </div>
      </section>

      {/* ── CTA banner ───────────────────────────────────────────────── */}
      <section className="flex flex-wrap items-center justify-between gap-6 border-t border-peach/40 bg-peach/12 px-6 py-[clamp(50px,6vw,80px)] md:px-16 lg:px-20">
        <div>
          <h2 className="font-display text-[clamp(26px,3.5vw,42px)] font-light text-warm">
            Todo en un solo lugar
          </h2>
          <p className="mt-2 text-[15px] text-warm-light">
            Navega por categorías y descubre todos los productos disponibles.
          </p>
        </div>
        <Link
          href="/catalogo"
          className="rounded-[18px] bg-accent px-7 py-3.5 text-[14px] font-semibold uppercase tracking-[0.04em] text-white transition-all duration-200 hover:bg-accent/85 hover:shadow-[0_6px_20px_rgba(201,123,132,0.4)]"
        >
          Ver catálogo completo
        </Link>
      </section>
    </>
  );
}
