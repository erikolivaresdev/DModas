"use client";

import { useState } from "react";
import ProductCard from "@/components/catalogo/ProductCard";
import type { Category } from "@/types/category";
import type { Product } from "@/types/product";

type Props = {
  categories: Category[];
  products: Product[];
};

export default function CatalogoClient({ categories, products }: Props) {
  const [activeId, setActiveId] = useState<string | number>("all");

  const categoryMap = new Map(categories.map((c) => [c.id, c.name]));

  const filtered =
    activeId === "all"
      ? products
      : products.filter((p) => String(p.category_id) === String(activeId));

  const productsByCategory = new Map<Category["id"], Product[]>();
  for (const product of filtered) {
    if (product.category_id === null) continue;
    const arr = productsByCategory.get(product.category_id) ?? [];
    arr.push(product);
    productsByCategory.set(product.category_id, arr);
  }

  const categoriesWithProducts = categories.filter((c) =>
    productsByCategory.has(c.id),
  );

  return (
    <div className="space-y-10">
      {/* Category tabs */}
      <div
        className="flex gap-1 overflow-x-auto border-b border-warm/8"
        style={{ scrollbarWidth: "none", WebkitOverflowScrolling: "touch" } as React.CSSProperties}
      >
        {[{ id: "all" as const, name: "Todas" }, ...categories].map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setActiveId(cat.id)}
            className={`shrink-0 border-b-2 px-5 py-4 pb-[17px] text-[13px] font-semibold uppercase tracking-[0.06em] transition-all duration-200 ${
              String(activeId) === String(cat.id)
                ? "-mb-px border-accent text-accent"
                : "border-transparent text-warm-light hover:text-warm"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Product count */}
      {filtered.length > 0 && (
        <p className="text-[13px] text-muted-rose">
          {filtered.length} {filtered.length === 1 ? "producto" : "productos"}
        </p>
      )}

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="py-24 text-center">
          <div className="mb-4 text-[2.5rem] text-muted-rose/40">✦</div>
          <p className="font-display mb-2 text-[24px] font-light text-warm-light">
            Sin resultados
          </p>
          <p className="mb-6 text-[14px] text-muted-rose">
            No hay productos en esta categoría.
          </p>
          <button
            type="button"
            onClick={() => setActiveId("all")}
            className="rounded-[18px] border-[1.5px] border-accent px-5 py-2.5 text-[13px] font-semibold uppercase tracking-[0.04em] text-accent transition-all hover:bg-accent hover:text-white"
          >
            Ver todos
          </button>
        </div>
      )}

      {/* Products grouped by category */}
      <div className="space-y-16">
        {activeId === "all"
          ? categoriesWithProducts.map((cat) => {
              const catProducts = productsByCategory.get(cat.id) ?? [];
              return (
                <section key={cat.id}>
                  <div className="mb-8 flex items-center gap-4">
                    <span className="font-display text-[28px] font-light text-warm">
                      {cat.name}
                    </span>
                    <span className="h-px flex-1 bg-warm/8" />
                    <span className="rounded-full border border-blush bg-blush px-3 py-0.5 text-[10px] font-semibold text-muted-rose">
                      {catProducts.length}{" "}
                      {catProducts.length === 1 ? "producto" : "productos"}
                    </span>
                  </div>
                  <ul className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
                    {catProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        categoryName={cat.name}
                      />
                    ))}
                  </ul>
                </section>
              );
            })
          : (
            <ul className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
              {filtered.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  categoryName={categoryMap.get(product.category_id ?? "") ?? undefined}
                />
              ))}
            </ul>
          )}
      </div>
    </div>
  );
}
