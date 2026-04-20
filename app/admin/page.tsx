import Link from "next/link";
import { connection } from "next/server";
import AdminLogoutButton from "@/components/admin/AdminLogoutButton";

export default async function AdminPage() {
  await connection();

  return (
    <main className="mx-auto min-h-screen max-w-5xl bg-gray-50 px-6 py-10">
      <div className="mb-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" className="text-sm text-blue-600 hover:underline">
            Volver al sitio
          </Link>
          <AdminLogoutButton />
        </div>
        <h1 className="mt-4 text-3xl font-bold text-gray-900">
          Panel de administración
        </h1>
        <p className="mt-1 text-gray-500">Gestiona el contenido del catálogo.</p>
      </div>

      <nav className="grid gap-4 sm:grid-cols-2">
        <Link
          href="/admin/categorias"
          className="rounded border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
        >
          <h2 className="font-semibold text-gray-900">Categorías</h2>
          <p className="mt-1 text-sm text-gray-500">
            Crear y gestionar categorías del catálogo.
          </p>
        </Link>

        <Link
          href="/admin/productos"
          className="rounded border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
        >
          <h2 className="font-semibold text-gray-900">Productos</h2>
          <p className="mt-1 text-sm text-gray-500">
            Crear, editar y gestionar productos.
          </p>
        </Link>
      </nav>
    </main>
  );
}
