import Link from "next/link";
import { connection } from "next/server";
import ProductCard from "@/components/catalogo/ProductCard";
import {
  getProductBySlug,
  getRelatedProducts,
  getCategoryById,
} from "@/services/catalogo.service";

type Props = {
  params: Promise<{ slug: string }>;
};

const categoryBg: Record<string, string> = {
  "Cuidado facial": "#fde8ee",
  "Champús": "#e8f0f5",
  "Cremas": "#fdf0e8",
  "Tratamientos": "#e8f5ea",
};

export default async function ProductoPage({ params }: Props) {
  await connection();

  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return (
      <main className="mx-auto max-w-5xl px-6 pt-[calc(68px+4rem)] pb-16">
        <p className="font-display mb-4 text-[24px] font-light text-warm-light">
          Producto no encontrado
        </p>
        <Link
          href="/catalogo"
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted-rose transition-colors hover:text-accent"
        >
          ← Volver al catálogo
        </Link>
      </main>
    );
  }

  const whatsappPhone = process.env.NEXT_PUBLIC_WHATSAPP_PHONE;
  const whatsappUrl = whatsappPhone
    ? `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(`Hola, me interesa este producto: ${product.name}`)}`
    : null;

  const [category, relatedProducts] = await Promise.all([
    product.category_id ? getCategoryById(product.category_id) : Promise.resolve(null),
    product.category_id
      ? getRelatedProducts(product.category_id, product.id, 3)
      : Promise.resolve([]),
  ]);

  const categoryName = category?.name ?? null;
  const imgBg = categoryName ? (categoryBg[categoryName] ?? "#f5ebe8") : "#f5ebe8";

  return (
    <div className="min-h-screen pt-[68px]">

      {/* ── Breadcrumb ── */}
      <div className="border-b border-warm/8 bg-white/90 px-6 py-4 md:px-16 lg:px-20">
        <div className="mx-auto max-w-5xl">
          <nav className="flex items-center gap-2 text-[12px] text-muted-rose">
            <Link href="/" className="transition-colors hover:text-accent">Inicio</Link>
            <span>›</span>
            <Link href="/catalogo" className="transition-colors hover:text-accent">Catálogo</Link>
            <span>›</span>
            <span className="text-warm">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* ── Ficha de producto ── */}
      <main className="bg-white">
        <div className="mx-auto grid max-w-5xl gap-0 md:grid-cols-2">

          {/* Imagen */}
          <div
            className="flex min-h-[380px] items-center justify-center p-10 md:min-h-[480px]"
            style={{ background: imgBg }}
          >
            {product.image_url ? (
              <img
                src={product.image_url}
                alt={product.name}
                className="max-h-[380px] max-w-[320px] rounded-lg object-contain"
              />
            ) : (
              <div className="flex flex-col items-center gap-4 text-muted-rose/50">
                <span className="text-[4rem]">✦</span>
                <span className="font-mono text-[11px] tracking-[0.05em]">imagen del producto</span>
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col justify-center px-8 py-12 md:px-14">
            {/* Category badge */}
            {categoryName && (
              <div
                className="mb-5 w-fit rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-warm-light"
                style={{ background: imgBg }}
              >
                {categoryName}
              </div>
            )}

            {/* Product name */}
            <h1 className="font-display mb-5 text-[clamp(32px,4vw,48px)] font-light leading-[1.1] text-warm">
              {product.name}
            </h1>

            {/* Ornament */}
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-14 bg-accent/30" />
              <span className="h-[3px] w-[3px] rounded-full bg-accent/50" />
            </div>

            {/* Description */}
            {product.description && (
              <p className="mb-6 text-[15px] leading-[1.8] text-warm-light">
                {product.description}
              </p>
            )}

            {/* Content */}
            {product.show_content && product.content && (
              <div className="mb-8 border-l-2 border-blush pl-4">
                <p className="text-[14px] leading-relaxed text-warm-light">
                  {product.content}
                </p>
              </div>
            )}

            {/* CTA buttons */}
            <div className="mt-2 flex flex-wrap gap-3">
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-[18px] bg-accent px-7 py-3.5 text-[14px] font-semibold uppercase tracking-[0.04em] text-white transition-all duration-200 hover:bg-accent/85 hover:shadow-[0_6px_20px_rgba(201,123,132,0.4)] hover:-translate-y-px"
                >
                  Consultar disponibilidad
                </a>
              )}
              <Link
                href="/catalogo"
                className="inline-flex items-center gap-2 rounded-[18px] border-[1.5px] border-accent px-7 py-3.5 text-[14px] font-semibold uppercase tracking-[0.04em] text-accent transition-all duration-200 hover:bg-accent hover:text-white hover:-translate-y-px"
              >
                Ver más productos
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* ── Productos relacionados ── */}
      {relatedProducts.length > 0 && (
        <section className="bg-blush px-6 py-16 md:px-16 lg:px-20">
          <div className="mx-auto max-w-5xl">
            <div className="mb-4 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-muted-rose">
              <span className="h-px w-8 bg-muted-rose" />
              También te puede interesar
            </div>
            <h2 className="font-display mb-10 text-[28px] font-light text-warm">
              Más en {categoryName ?? "nuestra colección"}
            </h2>
            <ul className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} categoryName={categoryName ?? undefined} />
              ))}
            </ul>
          </div>
        </section>
      )}

    </div>
  );
}
