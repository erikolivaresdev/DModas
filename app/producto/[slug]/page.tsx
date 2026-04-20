import Link from "next/link";
import { connection } from "next/server";
import { getProductBySlug } from "@/services/catalogo.service";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function ProductoPage({ params }: Props) {
  await connection();

  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return (
      <main className="mx-auto max-w-5xl px-6 py-16">
        <p className="font-display mb-4 text-2xl font-light italic text-stone-500">
          Producto no encontrado
        </p>
        <Link
          href="/catalogo"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-400 transition-colors hover:text-rose-700"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 18l-6-6 6-6" />
          </svg>
          Volver al catálogo
        </Link>
      </main>
    );
  }

  const whatsappPhone = process.env.NEXT_PUBLIC_WHATSAPP_PHONE;
  const whatsappUrl = whatsappPhone
    ? `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(`Hola, me interesa este producto: ${product.name}`)}`
    : null;

  return (
    <div className="min-h-screen">

      {/* ── Breadcrumb ── */}
      <div className="border-b border-rose-100/80 bg-white/90 px-6 py-4">
        <div className="mx-auto max-w-5xl">
          <Link
            href="/catalogo"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-400 transition-colors hover:text-rose-600"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
            Volver al catálogo
          </Link>
        </div>
      </div>

      {/* ── Ficha de producto ── */}
      <main className="mx-auto max-w-5xl px-6 py-14 md:py-20">
        <div className="grid gap-10 md:grid-cols-[1fr_1fr] md:gap-14 lg:gap-20">

          {/* ── Imagen ── */}
          <div className="overflow-hidden rounded-2xl border border-rose-100 bg-[#fdf8f5] shadow-[0_4px_24px_-8px_rgba(0,0,0,0.1)]">
            {product.image_url ? (
              <img
                src={product.image_url}
                alt={product.name}
                className="aspect-square w-full object-cover"
              />
            ) : (
              <div className="flex aspect-square w-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-rose-50 via-white to-pink-50">
                <svg
                  viewBox="0 0 32 32"
                  className="h-12 w-12 text-rose-200"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d="M16 0 L17.6 14.4 L32 16 L17.6 17.6 L16 32 L14.4 17.6 L0 16 L14.4 14.4 Z" />
                  <circle cx="16" cy="16" r="2.5" fill="white" />
                </svg>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-rose-300">
                  Sin imagen
                </span>
              </div>
            )}
          </div>

          {/* ── Información ── */}
          <div className="flex flex-col justify-center">

            {/* Etiqueta de marca */}
            <div className="mb-6 flex items-center gap-2.5">
              <span className="h-[3px] w-[3px] shrink-0 rounded-full bg-rose-400" aria-hidden />
              <span className="h-px w-4 shrink-0 bg-rose-200" aria-hidden />
              <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-rose-500">
                D&apos;Modas J&amp;Y Cosmetics
              </span>
            </div>

            {/* Nombre del producto */}
            <h1 className="font-display mb-7 text-4xl font-light italic leading-[1.1] text-stone-900 md:text-5xl lg:text-[3.25rem]">
              {product.name}
            </h1>

            {/* Separador ornamental */}
            <div className="mb-7 flex items-center gap-2.5">
              <span className="h-px w-14 bg-rose-200" />
              <span className="h-[3px] w-[3px] rounded-full bg-rose-300" />
            </div>

            {/* Descripción */}
            {product.description ? (
              <p className="mb-6 text-[0.95rem] leading-loose text-stone-600">
                {product.description}
              </p>
            ) : null}

            {/* Contenido adicional */}
            {product.show_content && product.content ? (
              <div className="mb-7 border-l-2 border-rose-100 pl-4">
                <p className="text-sm leading-relaxed text-stone-500">
                  {product.content}
                </p>
              </div>
            ) : null}

            {/* CTAs */}
            <div className="mt-8 space-y-4">
              {whatsappUrl ? (
                <div>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#25d366] px-7 py-3.5 text-sm font-medium tracking-wide text-white shadow-[0_4px_20px_-4px_rgba(37,211,102,0.45)] transition-all hover:bg-[#20bc5a] hover:shadow-[0_6px_24px_-4px_rgba(37,211,102,0.5)]"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 shrink-0"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Consultar por WhatsApp
                  </a>
                </div>
              ) : null}

              <Link
                href="/catalogo"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-400 transition-colors duration-150 hover:text-rose-700"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
                Ver más productos
              </Link>
            </div>

          </div>
        </div>
      </main>

    </div>
  );
}
