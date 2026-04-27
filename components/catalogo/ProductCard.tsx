import Link from "next/link";
import ProductImage from "@/components/catalogo/ProductImage";
import type { Product } from "@/types/product";

type Props = {
  product: Product;
  categoryName?: string;
};

const categoryBg: Record<string, string> = {
  "Cuidado facial": "#fde8ee",
  "Champús": "#e8f0f5",
  "Cremas": "#fdf0e8",
  "Tratamientos": "#e8f5ea",
};

export default function ProductCard({ product, categoryName }: Props) {
  const imgBg = categoryName ? (categoryBg[categoryName] ?? "#f5ebe8") : "#f5ebe8";

  return (
    <li className="group flex h-full flex-col overflow-hidden rounded-[18px] bg-white shadow-[0_2px_16px_rgba(61,44,38,0.07)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(201,123,132,0.18)]">

      {/* Image area */}
      <div
        className="relative overflow-hidden"
        style={{ background: imgBg, height: 220 }}
      >
        <ProductImage src={product.image_url} alt={product.name} />

        {/* Category badge */}
        {categoryName && (
          <div className="absolute left-3 top-3 rounded-full bg-white/85 px-[10px] py-[4px] text-[10px] font-semibold uppercase tracking-[0.08em] text-warm-light backdrop-blur-sm">
            {categoryName}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display mb-2 text-[20px] font-medium leading-[1.2] text-warm">
          <Link
            href={`/producto/${product.slug}`}
            className="transition-colors hover:text-accent"
          >
            {product.name}
          </Link>
        </h3>

        {product.description && (
          <p className="mb-3 flex-1 text-[13px] leading-[1.6] text-warm-light line-clamp-3">
            {product.description}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="text-[12px] font-medium text-muted-rose">
            {product.show_content && product.content ? product.content : ""}
          </span>
          <span className="text-[12px] font-semibold uppercase tracking-[0.06em] text-accent opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            Ver producto →
          </span>
        </div>
      </div>

    </li>
  );
}
