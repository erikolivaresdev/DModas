import Link from "next/link";
import ProductImage from "@/components/catalogo/ProductImage";
import type { Product } from "@/types/product";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  return (
    <li className="group flex h-full flex-col overflow-hidden rounded-2xl border border-rose-100 bg-white shadow-[0_2px_14px_-4px_rgba(0,0,0,0.07)] transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[0_8px_28px_-6px_rgba(0,0,0,0.11)]">

      {/* Imagen */}
      <div className="aspect-square overflow-hidden bg-[#fdf8f5]">
        <ProductImage src={product.image_url} alt={product.name} />
      </div>

      {/* Contenido */}
      <div className="flex flex-1 flex-col border-t border-rose-100/50 p-5">
        <h3 className="font-display min-h-[2.5rem] text-lg font-medium italic leading-tight text-stone-900">
          <Link
            href={`/producto/${product.slug}`}
            className="transition-colors hover:text-rose-700"
          >
            {product.name}
          </Link>
        </h3>

        {product.description ? (
          <p className="mt-2.5 min-h-[3.5rem] flex-1 text-[0.82rem] leading-relaxed text-stone-500 line-clamp-3">
            {product.description}
          </p>
        ) : (
          <div className="min-h-[3.5rem] flex-1" />
        )}

        {product.show_content && product.content ? (
          <p className="mt-2 min-h-6 text-xs leading-relaxed text-stone-400 line-clamp-2">
            {product.content}
          </p>
        ) : (
          <div className="min-h-6" />
        )}

        <Link
          href={`/producto/${product.slug}`}
          className="mt-5 block rounded-full border border-rose-200 px-4 py-2.5 text-center text-[0.8rem] font-medium tracking-wide text-rose-700 transition-all duration-200 hover:border-rose-600 hover:bg-rose-600 hover:text-white"
        >
          Ver producto
        </Link>
      </div>

    </li>
  );
}
