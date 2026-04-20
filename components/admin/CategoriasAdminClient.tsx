"use client";

import { FormEvent, useMemo, useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Category } from "@/types/category";

type Props = {
  initialCategories: Category[];
  initialError: boolean;
};

type Message = {
  type: "success" | "error";
  text: string;
} | null;

type CategoryForm = {
  name: string;
  slug: string;
  description: string;
  is_active: boolean;
  sort_order: string;
};

const emptyForm: CategoryForm = {
  name: "",
  slug: "",
  description: "",
  is_active: true,
  sort_order: "",
};

function normalizeBoolean(value: unknown) {
  return value === true || value === "true";
}

function parseSortOrder(value: string) {
  const trimmedValue = value.trim();

  if (!trimmedValue) {
    return null;
  }

  const numericValue = Number(trimmedValue);

  return Number.isFinite(numericValue) ? numericValue : null;
}

export default function CategoriasAdminClient({
  initialCategories,
  initialError,
}: Props) {
  const supabase = useMemo(() => createClient(), []);
  const formRef = useRef<HTMLElement>(null);
  const [categories, setCategories] = useState(initialCategories);
  const [form, setForm] = useState<CategoryForm>(emptyForm);
  const [editingCategoryId, setEditingCategoryId] = useState<Category["id"] | null>(null);
  const [message, setMessage] = useState<Message>(
    initialError
      ? { type: "error", text: "No se pudieron cargar las categorías." }
      : null,
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [togglingId, setTogglingId] = useState<Category["id"] | null>(null);
  const [deletingCategoryId, setDeletingCategoryId] = useState<Category["id"] | null>(null);

  const isEditing = editingCategoryId !== null;
  const isBusy = isSubmitting || togglingId !== null || deletingCategoryId !== null;

  async function refreshCategories() {
    const { data, error } = await supabase
      .from("categories")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error) {
      setMessage({
        type: "error",
        text: "La acción se completó, pero no se pudo refrescar la lista.",
      });
      return false;
    }

    setCategories((data ?? []) as Category[]);
    return true;
  }

  function startEditing(category: Category) {
    setEditingCategoryId(category.id);
    setMessage({
      type: "success",
      text: `Editando "${category.name}". Guarda los cambios o cancela para volver a crear.`,
    });
    setForm({
      name: category.name,
      slug: category.slug,
      description: category.description ?? "",
      is_active: normalizeBoolean(category.is_active),
      sort_order: category.sort_order === null ? "" : String(category.sort_order),
    });
    setTimeout(() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 0);
  }

  async function toggleActive(category: Category) {
    setTogglingId(category.id);
    setMessage(null);

    const newValue = !normalizeBoolean(category.is_active);

    const { error } = await supabase
      .from("categories")
      .update({ is_active: newValue })
      .eq("id", category.id);

    if (error) {
      setMessage({
        type: "error",
        text: `No se pudo cambiar el estado de "${category.name}". Inténtalo de nuevo.`,
      });
      setTogglingId(null);
      return;
    }

    setCategories((current) =>
      current.map((c) => (c.id === category.id ? { ...c, is_active: newValue } : c)),
    );
    setMessage({
      type: "success",
      text: `"${category.name}" ahora está ${newValue ? "activa" : "inactiva"}.`,
    });
    setTogglingId(null);
  }

  async function deleteCategory(category: Category) {
    const confirmed = window.confirm(
      `Seguro que quieres eliminar "${category.name}"? Solo se podra borrar si no tiene productos asociados.`,
    );

    if (!confirmed) {
      return;
    }

    setDeletingCategoryId(category.id);
    setMessage(null);

    const { count, error: productsError } = await supabase
      .from("products")
      .select("id", { count: "exact", head: true })
      .eq("category_id", category.id);

    if (productsError) {
      console.error("[categorias] products count error:", productsError);
      setMessage({
        type: "error",
        text: `No se pudo comprobar si "${category.name}" tiene productos asociados. (${productsError.message})`,
      });
      setDeletingCategoryId(null);
      return;
    }

    if ((count ?? 0) > 0) {
      setMessage({
        type: "error",
        text: `No se puede eliminar "${category.name}" porque tiene productos asociados. Mueve o elimina esos productos primero.`,
      });
      setDeletingCategoryId(null);
      return;
    }

    const { data, error } = await supabase
      .from("categories")
      .delete()
      .eq("id", category.id)
      .select("id");

    if (error) {
      console.error("[categorias] delete error:", error);
      setMessage({
        type: "error",
        text: `No se pudo eliminar "${category.name}". (${error.message})`,
      });
      setDeletingCategoryId(null);
      return;
    }

    if (!data || data.length === 0) {
      console.warn("[categorias] delete: 0 rows affected - posible bloqueo RLS");
      setMessage({
        type: "error",
        text: "No se elimino ninguna fila. Revisa las politicas RLS de categories en Supabase.",
      });
      setDeletingCategoryId(null);
      return;
    }

    if (editingCategoryId === category.id) {
      setEditingCategoryId(null);
      setForm(emptyForm);
    }

    await refreshCategories();
    setMessage({ type: "success", text: `Categoria "${category.name}" eliminada correctamente.` });
    setDeletingCategoryId(null);
  }

  function cancelEditing() {
    setEditingCategoryId(null);
    setForm(emptyForm);
    setMessage({ type: "success", text: "Edición cancelada. Puedes crear una nueva categoría." });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    const currentEditingId = editingCategoryId;

    const payload = {
      name: form.name.trim(),
      slug: form.slug.trim(),
      description: form.description.trim() || null,
      is_active: form.is_active === true,
      sort_order: parseSortOrder(form.sort_order),
    };

    let error;

    if (currentEditingId !== null) {
      const { data: userData, error: userError } = await supabase.auth.getUser();
      console.log("USER BEFORE CATEGORY UPDATE:", userData, userError);

      if (userError || !userData.user) {
        setMessage({
          type: "error",
          text: "No hay usuario autenticado. Inicia sesión de nuevo para actualizar categorías.",
        });
        setIsSubmitting(false);
        return;
      }

      console.log("CATEGORY UPDATE PAYLOAD:", payload);

      const updateResult = await supabase
        .from("categories")
        .update(payload)
        .eq("id", currentEditingId)
        .select();
      error = updateResult.error;

      console.log("CATEGORY UPDATE RESULT:", updateResult);

      if (error) {
        console.error("CATEGORY UPDATE ERROR:", error);
      } else if (!updateResult.data || updateResult.data.length === 0) {
        console.warn("CATEGORY UPDATE: 0 rows updated - likely blocked by RLS");
        setMessage({
          type: "error",
          text: "No se actualizó ninguna fila. Revisa las políticas RLS de categories en Supabase.",
        });
        setIsSubmitting(false);
        return;
      } else {
        console.log("CATEGORY UPDATE SUCCESS, rows updated:", updateResult.data.length);
      }
    } else {
      const insertResult = await supabase.from("categories").insert(payload);
      error = insertResult.error;
    }

    if (error) {
      console.error("[categorías] Supabase error:", error);
      setMessage({
        type: "error",
        text:
          currentEditingId !== null
            ? `No se pudo actualizar la categoría. (${error.message})`
            : `No se pudo crear la categoría. (${error.message})`,
      });
      setIsSubmitting(false);
      return;
    }

    await refreshCategories();
    setForm(emptyForm);
    setEditingCategoryId(null);
    setMessage({
      type: "success",
      text:
        currentEditingId !== null
          ? "Categoría actualizada correctamente."
          : "Categoría creada correctamente.",
    });
    setIsSubmitting(false);
  }

  return (
    <div className="space-y-8">
      <section
        ref={formRef}
        className={
          isEditing
            ? "rounded border border-blue-200 bg-blue-50/40 p-5 shadow-sm sm:p-6"
            : "rounded border border-gray-200 bg-white p-5 shadow-sm sm:p-6"
        }
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
              {isEditing ? "Modo edición" : "Nueva categoría"}
            </p>
            <h2 className="mt-1 text-xl font-semibold text-gray-900">
              {isEditing ? "Editar categoría" : "Crear categoría"}
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              {isEditing
                ? "Modifica los campos necesarios y guarda los cambios."
                : "Completa los campos para añadir una categoría al catálogo."}
            </p>
          </div>

          {isEditing ? (
            <button
              type="button"
              onClick={cancelEditing}
              disabled={isSubmitting}
              className="w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-60 sm:w-fit"
            >
              Cancelar edición
            </button>
          ) : null}
        </div>

        <form onSubmit={handleSubmit} className="mt-6 grid gap-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-1">
              <span className="text-sm font-medium text-gray-700">Nombre</span>
              <input
                required
                type="text"
                value={form.name}
                disabled={isSubmitting}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
                className="w-full rounded border border-gray-300 px-3 py-2 disabled:bg-gray-100"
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
                className="w-full rounded border border-gray-300 px-3 py-2 disabled:bg-gray-100"
              />
            </label>
          </div>

          <label className="space-y-1">
            <span className="text-sm font-medium text-gray-700">Descripción</span>
            <textarea
              value={form.description}
              disabled={isSubmitting}
              onChange={(event) => setForm({ ...form, description: event.target.value })}
              className="min-h-24 w-full rounded border border-gray-300 px-3 py-2 disabled:bg-gray-100"
            />
          </label>

          <div className="grid gap-4 sm:grid-cols-2 sm:items-end">
            <label className="space-y-1">
              <span className="text-sm font-medium text-gray-700">Orden</span>
              <input
                type="number"
                value={form.sort_order}
                disabled={isSubmitting}
                onChange={(event) => setForm({ ...form, sort_order: event.target.value })}
                className="w-full rounded border border-gray-300 px-3 py-2 disabled:bg-gray-100"
              />
            </label>

            <label className="flex rounded border border-gray-200 bg-white px-3 py-2">
              <input
                type="checkbox"
                checked={form.is_active}
                disabled={isSubmitting}
                onChange={(event) => setForm({ ...form, is_active: event.target.checked })}
                className="mt-0.5 h-4 w-4 disabled:cursor-not-allowed"
              />
              <span className="ml-2 text-sm font-medium text-gray-700">Categoría activa</span>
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

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700 disabled:cursor-not-allowed disabled:bg-gray-400 sm:w-fit"
          >
            {isSubmitting
              ? isEditing
                ? "Guardando cambios..."
                : "Creando categoría..."
              : isEditing
                ? "Guardar cambios"
                : "Crear categoría"}
          </button>
        </form>
      </section>

      <section className="overflow-x-auto rounded border border-gray-200 bg-white shadow-sm">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-left text-xs uppercase tracking-wider text-gray-500">
            <tr>
              <th className="px-4 py-3">Nombre</th>
              <th className="px-4 py-3">Slug</th>
              <th className="px-4 py-3">Descripción</th>
              <th className="px-4 py-3">Activa</th>
              <th className="px-4 py-3">Orden</th>
              <th className="px-4 py-3">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 bg-white">
            {categories.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-6 text-center text-gray-400">
                  No hay categorías registradas.
                </td>
              </tr>
            ) : (
              categories.map((category) => (
                <tr
                  key={category.id}
                  className={
                    editingCategoryId === category.id ? "bg-blue-50" : "hover:bg-gray-50"
                  }
                >
                  <td className="px-4 py-3 font-medium text-gray-900">{category.name}</td>
                  <td className="px-4 py-3 text-gray-500">{category.slug}</td>
                  <td className="px-4 py-3 text-gray-500">{category.description ?? "-"}</td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      disabled={isBusy || togglingId === category.id}
                      onClick={() => toggleActive(category)}
                      className={
                        normalizeBoolean(category.is_active)
                          ? "rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700 hover:bg-green-200 disabled:cursor-not-allowed disabled:opacity-50"
                          : "rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-500 hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-50"
                      }
                    >
                      {togglingId === category.id
                        ? "Actualizando..."
                        : normalizeBoolean(category.is_active)
                          ? "Activa"
                          : "Inactiva"}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-gray-500">{category.sort_order ?? "-"}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => startEditing(category)}
                        disabled={isBusy}
                        className="rounded border border-gray-300 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteCategory(category)}
                        disabled={isBusy}
                        className="rounded border border-red-200 px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {deletingCategoryId === category.id ? "Eliminando..." : "Eliminar"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>
    </div>
  );
}
