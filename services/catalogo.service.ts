import { createClient } from "@/lib/supabase/server";
import type { Category } from "@/types/category";
import type { Product } from "@/types/product";

export async function getCatalogoData(): Promise<{
  categories: Category[];
  products: Product[];
  error: boolean;
}> {
  const supabase = await createClient();

  const [categoriesResult, productsResult] = await Promise.all([
    supabase
      .from("categories")
      .select("*")
      .eq("is_active", true)
      .order("sort_order", { ascending: true }),
    supabase
      .from("products")
      .select("*")
      .eq("is_visible", true)
      .order("created_at", { ascending: true }),
  ]);

  if (categoriesResult.error || productsResult.error) {
    return { categories: [], products: [], error: true };
  }

  return {
    categories: (categoriesResult.data ?? []) as Category[],
    products: (productsResult.data ?? []) as Product[],
    error: false,
  };
}

export async function getCategories(): Promise<{ categories: Category[]; error: boolean }> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error) return { categories: [], error: true };

  return { categories: (data ?? []) as Category[], error: false };
}

export async function getAdminProductsData(): Promise<{
  categories: Category[];
  products: Product[];
  error: boolean;
}> {
  const supabase = await createClient();

  const [categoriesResult, productsResult] = await Promise.all([
    supabase.from("categories").select("*").order("sort_order", { ascending: true }),
    supabase.from("products").select("*").order("created_at", { ascending: true }),
  ]);

  if (categoriesResult.error || productsResult.error) {
    return { categories: [], products: [], error: true };
  }

  return {
    categories: (categoriesResult.data ?? []) as Category[],
    products: (productsResult.data ?? []) as Product[],
    error: false,
  };
}

export async function getFeaturedProducts(limit = 4): Promise<{
  products: Product[];
  error: boolean;
}> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("is_visible", true)
    .eq("is_featured", true)
    .order("created_at", { ascending: true })
    .limit(limit);

  if (error) return { products: [], error: true };

  return { products: (data ?? []) as Product[], error: false };
}

export async function getFeaturedCategories(limit = 6): Promise<{
  categories: Category[];
  error: boolean;
}> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .eq("is_active", true)
    .order("sort_order", { ascending: true })
    .limit(limit);

  if (error) return { categories: [], error: true };

  return { categories: (data ?? []) as Category[], error: false };
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .eq("is_visible", true)
    .single();

  if (error || !data) return null;

  return data as Product;
}

export async function getRelatedProducts(
  categoryId: string | number,
  excludeId: string | number,
  limit = 3,
): Promise<Product[]> {
  const supabase = await createClient();

  const { data } = await supabase
    .from("products")
    .select("*")
    .eq("is_visible", true)
    .eq("category_id", categoryId)
    .neq("id", excludeId)
    .limit(limit);

  return (data ?? []) as Product[];
}

export async function getCategoryById(id: string | number): Promise<Category | null> {
  const supabase = await createClient();

  const { data } = await supabase
    .from("categories")
    .select("*")
    .eq("id", id)
    .single();

  return data as Category | null;
}
