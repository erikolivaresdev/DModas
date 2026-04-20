import Link from "next/link";
import { connection } from "next/server";
import AdminLogoutButton from "@/components/admin/AdminLogoutButton";
import CategoriasAdminClient from "@/components/admin/CategoriasAdminClient";
import { getCategories } from "@/services/catalogo.service";

export default async function AdminCategoriasPage() {
  await connection();

  const { categories, error } = await getCategories();

  return (
    <main className="mx-auto min-h-screen max-w-5xl bg-gray-50 px-6 py-10">
      <div className="mb-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/admin" className="text-sm text-blue-600 hover:underline">
            Volver al panel
          </Link>
          <AdminLogoutButton />
        </div>
        <h1 className="mt-4 text-3xl font-bold text-gray-900">
          Gestión de Categorías
        </h1>
        <p className="mt-1 text-gray-500">
          Crea categorías y revisa las que aparecen en el catálogo.
        </p>
      </div>

      <CategoriasAdminClient initialCategories={categories} initialError={error} />
    </main>
  );
}
