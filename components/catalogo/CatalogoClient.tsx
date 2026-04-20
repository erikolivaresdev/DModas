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
  const [search, setSearch] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState("all");

  const normalizedSearch = search.trim().toLowerCase();

  const filteredProducts = products.filter((product) => {
    const matchesSearch = normalizedSearch
      ? product.name.toLowerCase().includes(normalizedSearch)
      : true;
    const matchesCategory =
      selectedCategoryId === "all" ||
      String(product.category_id) === selectedCategoryId;
    return matchesSearch && matchesCategory;
  });

  const productsByCategory = new Map<Category["id"], Product[]>();
  for (const product of filteredProducts) {
    if (product.category_id === null) continue;
    const categoryProducts = productsByCategory.get(product.category_id) ?? [];
    categoryProducts.push(product);
    productsByCategory.set(product.category_id, categoryProducts);
  }

  const categoriesWithProducts = categories.filter((category) =>
    productsByCategory.has(category.id),
  );

  const hasFilters = search !== "" || selectedCategoryId !== "all";

  function clearFilters() {
    setSearch("");
    setSelectedCategoryId("all");
  }

  return (
    <div className="space-y-10">
      <div className="rounded-2xl border border-rose-100/80 bg-white/80 p-3 shadow-[0_10px_30px_-24px_rgba(120,20,60,0.35)] backdrop-blur-sm sm:p-4">
        <div className="mb-3 flex items-center justify-between gap-4 px-1">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-rose-500">
            Filtrar catálogo
          </p>
          <span className="hidden h-px flex-1 bg-rose-100 sm:block" aria-hidden />
        </div>

        <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(14rem,16rem)] md:items-end">
          <div className="relative min-w-0">
            <span className="pointer-events-none absolute inset-y-0 left-0 flex w-12 items-center justify-center text-rose-300">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.75}
                aria-hidden
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
              </svg>
            </span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscar producto..."
              className="h-12 w-full rounded-xl border border-rose-100/80 bg-[#fdf8f5] pl-12 pr-4 text-sm text-stone-700 shadow-inner shadow-white/40 placeholder:text-stone-400 focus:border-rose-300 focus:outline-none focus:ring-2 focus:ring-rose-100/60"
            />
          </div>

          <div className="min-w-0 space-y-1">
            <label htmlFor="category-filter" className="pl-1 text-xs font-medium text-stone-500">
              Categoría
            </label>
            <div className="relative">
              <select
                id="category-filter"
                value={selectedCategoryId}
                onChange={(event) => setSelectedCategoryId(event.target.value)}
                className="h-12 w-full appearance-none rounded-xl border border-rose-100/80 bg-[#fdf8f5] pl-4 pr-10 text-sm font-medium text-stone-700 shadow-inner shadow-white/40 focus:border-rose-300 focus:outline-none focus:ring-2 focus:ring-rose-100/60"
              >
                <option value="all">Todas las categorías</option>
                {categories.map((category) => (
                  <option key={category.id} value={String(category.id)}>
                    {category.name}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-rose-400" aria-hidden>
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {hasFilters && categoriesWithProducts.length > 0 && (
        <p className="text-sm text-stone-400">
          {filteredProducts.length}{" "}
          {filteredProducts.length === 1 ? "producto encontrado" : "productos encontrados"}
        </p>
      )}

      {categoriesWithProducts.length === 0 && (
        <div className="py-24 text-center">
          <div className="mb-5 flex justify-center text-rose-200">
            <svg width="30" height="30" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
              <path d="M10 0 L13 7 L20 10 L13 13 L10 20 L7 13 L0 10 L7 7 Z" />
            </svg>
          </div>
          <p className="font-display mb-2 text-2xl font-light italic text-stone-500">
            Sin resultados
          </p>
          <p className="mb-7 text-sm text-stone-400">
            No encontramos productos con esos criterios.
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white px-5 py-2.5 text-sm font-medium text-rose-700 shadow-sm transition-all duration-200 hover:bg-rose-50"
            >
              Limpiar filtros
            </button>
          )}
        </div>
      )}

      <div className="space-y-20">
        {categoriesWithProducts.map((category) => {
          const count = productsByCategory.get(category.id)?.length ?? 0;
          return (
            <section key={category.id}>
              <div className="mb-8 flex items-center gap-4">
                <span className="h-[3px] w-[3px] shrink-0 rounded-full bg-rose-400" aria-hidden />
                <span className="font-display text-2xl font-light italic text-stone-800">
                  {category.name}
                </span>
                <span className="h-px flex-1 bg-rose-100" aria-hidden />
                <span className="shrink-0 rounded-full border border-rose-100/80 bg-rose-50/70 px-2.5 py-0.5 text-[10px] font-semibold text-rose-500">
                  {count} {count === 1 ? "producto" : "productos"}
                </span>
              </div>

              <ul className="grid items-stretch gap-6 sm:grid-cols-2 md:grid-cols-3">
                {productsByCategory.get(category.id)?.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
