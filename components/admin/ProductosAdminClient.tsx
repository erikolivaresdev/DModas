"use client";

import { ChangeEvent, FormEvent, useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Category } from "@/types/category";
import type { Product } from "@/types/product";

type Props = {
  initialProducts: Product[];
  initialCategories: Category[];
  initialError: boolean;
};

type Message = { type: "success" | "error"; text: string } | null;

const PRODUCT_IMAGES_BUCKET = "product-images";

type ProductForm = {
  name: string;
  slug: string;
  description: string;
  content: string;
  show_content: boolean;
  image_url: string;
  category_id: string;
  is_visible: boolean;
  is_featured: boolean;
};

const emptyForm: ProductForm = {
  name: "",
  slug: "",
  description: "",
  content: "",
  show_content: false,
  image_url: "",
  category_id: "",
  is_visible: true,
  is_featured: false,
};

function normalizeBoolean(value: unknown) {
  return value === true || value === "true";
}

function createProductImagePath() {
  const uniqueId = crypto.randomUUID();
  return `products/${Date.now()}-${uniqueId}.webp`;
}

function getProductImageStoragePath(imageUrl: string | null) {
  if (!imageUrl) {
    return null;
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

  if (!supabaseUrl) {
    return null;
  }

  try {
    const parsedUrl = new URL(imageUrl.trim());
    const parsedSupabaseUrl = new URL(supabaseUrl);

    if (parsedUrl.origin !== parsedSupabaseUrl.origin) {
      return null;
    }

    const storagePrefix = `/storage/v1/object/public/${PRODUCT_IMAGES_BUCKET}/`;
    const pathname = decodeURIComponent(parsedUrl.pathname);

    if (!pathname.startsWith(storagePrefix)) {
      return null;
    }

    const filePath = pathname.slice(storagePrefix.length).replace(/^\/+/, "");

    return filePath || null;
  } catch {
    return null;
  }
}

async function optimizeImage(file: File): Promise<Blob> {
  const MAX_SIDE = 1200;
  const QUALITY = 0.8;

  return new Promise((resolve, reject) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(objectUrl);

      let { width, height } = img;
      if (width > MAX_SIDE || height > MAX_SIDE) {
        if (width >= height) {
          height = Math.round((height * MAX_SIDE) / width);
          width = MAX_SIDE;
        } else {
          width = Math.round((width * MAX_SIDE) / height);
          height = MAX_SIDE;
        }
      }

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");

      if (!ctx) {
        reject(new Error("No se pudo crear el contexto del canvas"));
        return;
      }

      ctx.drawImage(img, 0, 0, width, height);
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            reject(new Error("No se pudo convertir la imagen"));
            return;
          }
          resolve(blob);
        },
        "image/webp",
        QUALITY,
      );
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("No se pudo cargar la imagen"));
    };

    img.src = objectUrl;
  });
}

export default function ProductosAdminClient({
  initialProducts,
  initialCategories,
  initialError,
}: Props) {
  const supabase = useMemo(() => createClient(), []);
  const [products, setProducts] = useState(initialProducts);
  const [categories] = useState(initialCategories);
  const [form, setForm] = useState<ProductForm>(emptyForm);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [message, setMessage] = useState<Message>(
    initialError ? { type: "error", text: "No se pudieron cargar los productos." } : null,
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imageStatus, setImageStatus] = useState<"processing" | "uploading" | "ready" | null>(null);
  const [updatingProductId, setUpdatingProductId] = useState<Product["id"] | null>(null);
  const [deletingProductId, setDeletingProductId] = useState<Product["id"] | null>(null);

  const isEditing = editingProduct !== null;
  const isImageBusy = imageStatus === "processing" || imageStatus === "uploading";
  const isBusy =
    isSubmitting || isImageBusy || updatingProductId !== null || deletingProductId !== null;

  function getCategoryName(categoryId: Product["category_id"]) {
    if (categoryId === null) {
      return "-";
    }

    return categories.find((category) => String(category.id) === String(categoryId))?.name ?? "-";
  }

  async function refreshProducts() {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: true });

    if (error) {
      setMessage({
        type: "error",
        text: "La acción se completó, pero no se pudo refrescar la lista.",
      });
      return;
    }

    setProducts((data ?? []) as Product[]);
  }

  function handleStartEdit(product: Product) {
    setEditingProduct(product);
    setImageStatus(null);
    setMessage({
      type: "success",
      text: `Editando "${product.name}". Guarda los cambios o cancela para volver a crear.`,
    });
    setForm({
      name: product.name ?? "",
      slug: product.slug ?? "",
      description: product.description ?? "",
      content: product.content ?? "",
      show_content: normalizeBoolean(product.show_content),
      image_url: product.image_url ?? "",
      category_id: product.category_id != null ? String(product.category_id) : "",
      is_visible: normalizeBoolean(product.is_visible),
      is_featured: normalizeBoolean(product.is_featured),
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleCancelEdit() {
    setEditingProduct(null);
    setForm(emptyForm);
    setImageStatus(null);
    setMessage({ type: "success", text: "Edición cancelada. Puedes crear un nuevo producto." });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    const payload = {
      name: form.name.trim(),
      slug: form.slug.trim(),
      description: form.description.trim() || null,
      content: form.content.trim() || null,
      show_content: form.show_content === true,
      image_url: form.image_url.trim() || null,
      category_id: form.category_id || null,
      is_visible: form.is_visible === true,
      is_featured: form.is_featured === true,
    };

    if (editingProduct) {
      const previousImageUrl = editingProduct.image_url ?? null;
      const nextImageUrl = payload.image_url ?? null;

      console.log("[productos] PRODUCT EDIT OLD IMAGE:", previousImageUrl);
      console.log("[productos] PRODUCT EDIT NEW IMAGE:", nextImageUrl);

      const updateResult = await supabase
        .from("products")
        .update(payload)
        .eq("id", editingProduct.id)
        .select();

      if (updateResult.error) {
        console.error("[productos] PRODUCT UPDATE ERROR:", updateResult.error);
        setMessage({
          type: "error",
          text: `No se pudo actualizar el producto. (${updateResult.error.message})`,
        });
        setIsSubmitting(false);
        return;
      }

      if (!updateResult.data || updateResult.data.length === 0) {
        console.warn("[productos] PRODUCT UPDATE ERROR: 0 rows affected - posible bloqueo RLS");
        setMessage({
          type: "error",
          text: "No se actualizó ninguna fila. Revisa las políticas RLS de products en Supabase.",
        });
        setIsSubmitting(false);
        return;
      }

      // Producto guardado — intentar limpiar imagen antigua de forma no bloqueante
      let successMessage = "Producto actualizado correctamente.";

      const shouldDeleteOldImage =
        previousImageUrl !== null &&
        previousImageUrl !== nextImageUrl &&
        getProductImageStoragePath(previousImageUrl) !== null;

      if (shouldDeleteOldImage) {
        const oldStoragePath = getProductImageStoragePath(previousImageUrl);
        const { error: oldImageDeleteError } = await supabase.storage
          .from(PRODUCT_IMAGES_BUCKET)
          .remove([oldStoragePath!]);

        if (oldImageDeleteError) {
          console.error("[productos] OLD IMAGE DELETE ERROR:", oldImageDeleteError);
          successMessage =
            "Producto actualizado correctamente. No se pudo eliminar la imagen anterior (puedes ignorarlo).";
        } else {
          successMessage = "Producto actualizado correctamente. Imagen anterior eliminada.";
        }
      }

      setEditingProduct(null);
      setForm(emptyForm);
      setImageStatus(null);
      setMessage({ type: "success", text: successMessage });
    } else {
      const { error: insertError } = await supabase.from("products").insert(payload);

      if (insertError) {
        console.error("[productos] insert error:", insertError);
        setMessage({
          type: "error",
          text: `No se pudo crear el producto. (${insertError.message})`,
        });
        setIsSubmitting(false);
        return;
      }

      setForm(emptyForm);
      setMessage({ type: "success", text: "Producto creado correctamente." });
    }

    await refreshProducts();
    setIsSubmitting(false);
  }

  async function updateProductStatus(
    product: Product,
    field: "is_visible" | "is_featured",
    value: boolean,
  ) {
    setUpdatingProductId(product.id);
    setMessage(null);

    const { error } = await supabase
      .from("products")
      .update({ [field]: value })
      .eq("id", product.id);

    if (error) {
      setMessage({
        type: "error",
        text: `No se pudo actualizar "${product.name}". Inténtalo de nuevo.`,
      });
      setUpdatingProductId(null);
      return;
    }

    setProducts((currentProducts) =>
      currentProducts.map((currentProduct) =>
        currentProduct.id === product.id
          ? { ...currentProduct, [field]: value }
          : currentProduct,
      ),
    );
    setUpdatingProductId(null);
  }

  async function handleDeleteProduct(product: Product) {
    const confirmed = window.confirm(
      `Seguro que quieres eliminar "${product.name}"? Esta accion no se puede deshacer.`,
    );

    if (!confirmed) {
      return;
    }

    setDeletingProductId(product.id);
    setMessage(null);

    const { data: currentProduct, error: productError } = await supabase
      .from("products")
      .select("image_url")
      .eq("id", product.id)
      .single();

    if (productError) {
      console.error("[productos] get product before delete error:", productError);
      setMessage({
        type: "error",
        text: `No se pudo comprobar la imagen asociada a "${product.name}". (${productError.message})`,
      });
      setDeletingProductId(null);
      return;
    }

    const storagePath = getProductImageStoragePath(currentProduct?.image_url ?? product.image_url);

    if (storagePath) {
      const { error: storageError } = await supabase.storage
        .from(PRODUCT_IMAGES_BUCKET)
        .remove([storagePath]);

      if (storageError) {
        console.error("[productos] storage delete error:", storageError);
        setMessage({
          type: "error",
          text: `No se pudo eliminar la imagen asociada. El producto no se borro para evitar archivos inconsistentes. (${storageError.message})`,
        });
        setDeletingProductId(null);
        return;
      }
    }

    const { data, error } = await supabase.from("products").delete().eq("id", product.id).select("id");

    if (error) {
      console.error("[productos] delete error:", error);
      setMessage({
        type: "error",
        text: `No se pudo eliminar "${product.name}". (${error.message})`,
      });
      setDeletingProductId(null);
      return;
    }

    if (!data || data.length === 0) {
      console.warn("[productos] delete: 0 rows affected - posible bloqueo RLS");
      setMessage({
        type: "error",
        text: "No se elimino ninguna fila. Revisa las politicas RLS de products en Supabase.",
      });
      setDeletingProductId(null);
      return;
    }

    if (editingProduct?.id === product.id) {
      setEditingProduct(null);
      setForm(emptyForm);
    }

    await refreshProducts();
    setMessage({
      type: "success",
      text: storagePath
        ? `Producto "${product.name}" e imagen asociada eliminados correctamente.`
        : `Producto "${product.name}" eliminado correctamente.`,
    });
    setDeletingProductId(null);
  }

  async function handleImageUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    setImageStatus("processing");
    setMessage(null);

    let optimized: Blob;
    try {
      optimized = await optimizeImage(file);
    } catch (err) {
      console.error("[productos] image optimization error:", err);
      setMessage({ type: "error", text: "No se pudo procesar la imagen. Intenta con otro archivo." });
      setImageStatus(null);
      event.target.value = "";
      return;
    }

    setImageStatus("uploading");

    const filePath = createProductImagePath();
    const { error: uploadError } = await supabase.storage
      .from(PRODUCT_IMAGES_BUCKET)
      .upload(filePath, optimized, {
        contentType: "image/webp",
        cacheControl: "3600",
        upsert: true,
      });

    if (uploadError) {
      console.error("[productos] storage upload error:", uploadError);
      setMessage({
        type: "error",
        text: `No se pudo subir la imagen. (${uploadError.message})`,
      });
      setImageStatus(null);
      event.target.value = "";
      return;
    }

    const { data } = supabase.storage.from(PRODUCT_IMAGES_BUCKET).getPublicUrl(filePath);

    setForm((currentForm) => ({ ...currentForm, image_url: data.publicUrl }));
    setImageStatus("ready");
    setMessage({ type: "success", text: "Imagen lista. Guarda el producto para conservarla." });
    event.target.value = "";
  }

  return (
    <div className="space-y-8">
      <section
        className={
          isEditing
            ? "rounded border border-blue-200 bg-blue-50/40 p-5 shadow-sm sm:p-6"
            : "rounded border border-gray-200 bg-white p-5 shadow-sm sm:p-6"
        }
      >
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
              {isEditing ? "Modo edición" : "Nuevo producto"}
            </p>
            <h2 className="mt-1 text-xl font-semibold text-gray-900">
              {isEditing ? `Editando: ${editingProduct.name}` : "Crear producto"}
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              {isEditing
                ? "Actualiza la información del producto y guarda los cambios."
                : "Completa la información básica y añade una imagen si está disponible."}
            </p>
          </div>

          {isEditing ? (
            <button
              type="button"
              onClick={handleCancelEdit}
              disabled={isSubmitting}
              className="w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-60 sm:w-fit"
            >
              Cancelar edición
            </button>
          ) : null}
        </div>

        <form onSubmit={handleSubmit} className="grid gap-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-1">
              <span className="text-sm font-medium text-gray-700">Nombre</span>
              <input
                required
                type="text"
                value={form.name}
                disabled={isSubmitting}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
                className="w-full rounded border border-gray-300 px-3 py-2 text-sm disabled:bg-gray-100"
              />
            </label>

            <label className="space-y-1">
              <span className="text-sm font-medium text-gray-700">Slug</span>
              <input
                required
                type="text"
                value={form.slug}
                disabled={isSubmitting}
                onChange={(event) => setForm({ ...form, slug: event.target.value })}
                className="w-full rounded border border-gray-300 px-3 py-2 text-sm disabled:bg-gray-100"
              />
            </label>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <label className="space-y-1">
              <span className="text-sm font-medium text-gray-700">Descripción</span>
              <textarea
                value={form.description}
                disabled={isSubmitting}
                onChange={(event) => setForm({ ...form, description: event.target.value })}
                className="min-h-24 w-full rounded border border-gray-300 px-3 py-2 text-sm disabled:bg-gray-100"
              />
            </label>

            <label className="space-y-1">
              <span className="text-sm font-medium text-gray-700">Contenido</span>
              <textarea
                value={form.content}
                disabled={isSubmitting}
                onChange={(event) => setForm({ ...form, content: event.target.value })}
                className="min-h-24 w-full rounded border border-gray-300 px-3 py-2 text-sm disabled:bg-gray-100"
              />
            </label>
          </div>

          <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
            <div className="grid gap-4">
              <label className="space-y-1">
                <span className="text-sm font-medium text-gray-700">URL de imagen</span>
                <input
                  type="text"
                  value={form.image_url}
                  disabled={isSubmitting || isImageBusy}
                  onChange={(event) => setForm({ ...form, image_url: event.target.value })}
                  className="w-full rounded border border-gray-300 px-3 py-2 text-sm disabled:bg-gray-100"
                />
              </label>

              <label className="space-y-1">
                <span className="text-sm font-medium text-gray-700">Subir imagen</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={isSubmitting || isImageBusy}
                  className="w-full rounded border border-gray-300 px-3 py-2 text-sm disabled:bg-gray-100"
                />
                <span
                  className={`block text-xs ${
                    imageStatus === "ready"
                      ? "font-medium text-green-700"
                      : isImageBusy
                        ? "text-blue-600"
                        : "text-gray-500"
                  }`}
                >
                  {imageStatus === "processing"
                    ? "Procesando imagen..."
                    : imageStatus === "uploading"
                      ? "Subiendo imagen..."
                      : imageStatus === "ready"
                        ? "Imagen lista"
                        : "Se optimizara y subira automaticamente al seleccionarla."}
                </span>
              </label>

              <label className="space-y-1">
                <span className="text-sm font-medium text-gray-700">Categoría</span>
                <select
                  value={form.category_id}
                  disabled={isSubmitting}
                  onChange={(event) => setForm({ ...form, category_id: event.target.value })}
                  className="w-full rounded border border-gray-300 px-3 py-2 text-sm disabled:bg-gray-100"
                >
                  <option value="">Sin categoría</option>
                  {categories.map((category) => (
                    <option key={category.id} value={String(category.id)}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="rounded border border-gray-200 bg-gray-50 p-3">
              <p className="mb-2 text-sm font-medium text-gray-700">Vista previa</p>
              {form.image_url ? (
                <>
                  <img
                    src={form.image_url}
                    alt="Vista previa del producto"
                    className="aspect-square w-full rounded border border-gray-200 bg-white object-cover"
                  />
                  <p className="mt-2 break-all text-xs text-gray-500">{form.image_url}</p>
                </>
              ) : (
                <div className="flex aspect-square items-center justify-center rounded border border-dashed border-gray-300 bg-white text-center text-xs text-gray-400">
                  Sin imagen seleccionada
                </div>
              )}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <label className="flex rounded border border-gray-200 bg-white px-3 py-2">
              <input
                type="checkbox"
                checked={form.is_visible}
                disabled={isSubmitting}
                onChange={(event) => setForm({ ...form, is_visible: event.target.checked })}
                className="mt-0.5 h-4 w-4 disabled:cursor-not-allowed"
              />
              <span className="ml-2 text-sm font-medium text-gray-700">Visible</span>
            </label>

            <label className="flex rounded border border-gray-200 bg-white px-3 py-2">
              <input
                type="checkbox"
                checked={form.is_featured}
                disabled={isSubmitting}
                onChange={(event) => setForm({ ...form, is_featured: event.target.checked })}
                className="mt-0.5 h-4 w-4 disabled:cursor-not-allowed"
              />
              <span className="ml-2 text-sm font-medium text-gray-700">Destacado</span>
            </label>

            <label className="flex rounded border border-gray-200 bg-white px-3 py-2">
              <input
                type="checkbox"
                checked={form.show_content}
                disabled={isSubmitting}
                onChange={(event) => setForm({ ...form, show_content: event.target.checked })}
                className="mt-0.5 h-4 w-4 disabled:cursor-not-allowed"
              />
              <span className="ml-2 text-sm font-medium text-gray-700">Mostrar contenido</span>
            </label>
          </div>

          {message ? (
            <p
              className={
                message.type === "success"
                  ? "rounded border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-800"
                  : "rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
              }
            >
              {message.text}
            </p>
          ) : null}

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="submit"
              disabled={isSubmitting || isImageBusy}
              className="rounded bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700 disabled:cursor-not-allowed disabled:bg-gray-400"
            >
              {isSubmitting
                ? isEditing
                  ? "Guardando cambios..."
                  : "Creando producto..."
                : isEditing
                  ? "Guardar cambios"
                  : "Crear producto"}
            </button>

            {isEditing ? (
              <button
                type="button"
                onClick={handleCancelEdit}
                disabled={isSubmitting}
                className="rounded border border-gray-300 px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-60"
              >
                Cancelar
              </button>
            ) : null}
          </div>
        </form>
      </section>

      <section className="overflow-x-auto rounded border border-gray-200 bg-white shadow-sm">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-left text-xs uppercase tracking-wider text-gray-500">
            <tr>
              <th className="px-4 py-3">Nombre</th>
              <th className="px-4 py-3">Categoría</th>
              <th className="px-4 py-3">Visible</th>
              <th className="px-4 py-3">Destacado</th>
              <th className="px-4 py-3">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 bg-white">
            {products.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-gray-400">
                  No hay productos registrados.
                </td>
              </tr>
            ) : (
              products.map((product) => {
                const isVisible = normalizeBoolean(product.is_visible);
                const isFeatured = normalizeBoolean(product.is_featured);

                return (
                  <tr
                    key={product.id}
                    className={
                      editingProduct?.id === product.id
                        ? "bg-blue-50"
                        : "hover:bg-gray-50"
                    }
                  >
                    <td className="px-4 py-3 font-medium text-gray-900">{product.name}</td>
                    <td className="px-4 py-3 text-gray-500">
                      {getCategoryName(product.category_id)}
                    </td>
                    <td className="px-4 py-3">
                      <label className="flex w-fit items-center gap-2">
                        <input
                          type="checkbox"
                          checked={isVisible}
                          disabled={isBusy || updatingProductId === product.id}
                          onChange={(event) =>
                            updateProductStatus(product, "is_visible", event.target.checked)
                          }
                          className="h-4 w-4"
                        />
                        <span className="text-gray-600">{isVisible ? "Sí" : "No"}</span>
                      </label>
                    </td>
                    <td className="px-4 py-3">
                      <label className="flex w-fit items-center gap-2">
                        <input
                          type="checkbox"
                          checked={isFeatured}
                          disabled={isBusy || updatingProductId === product.id}
                          onChange={(event) =>
                            updateProductStatus(product, "is_featured", event.target.checked)
                          }
                          className="h-4 w-4"
                        />
                        <span className="text-gray-600">{isFeatured ? "Sí" : "No"}</span>
                      </label>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => handleStartEdit(product)}
                          disabled={isBusy}
                          className="rounded border border-gray-300 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          Editar
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteProduct(product)}
                          disabled={isBusy}
                          className="rounded border border-red-200 px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          {deletingProductId === product.id ? "Eliminando..." : "Eliminar"}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </section>
    </div>
  );
}
