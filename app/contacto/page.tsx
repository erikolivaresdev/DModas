import Link from "next/link";

const whatsappPhone = process.env.NEXT_PUBLIC_WHATSAPP_PHONE;
const whatsappMessage = "Hola, me gustaría recibir información sobre sus productos";
const whatsappUrl = whatsappPhone
  ? `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(whatsappMessage)}`
  : null;

export default function ContactoPage() {
  return (
    <div className="min-h-screen">

      {/* ── Cabecera ── */}
      <header className="border-b border-rose-100/80 bg-white/70 px-6 py-14">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-stone-400 transition-colors hover:text-rose-600"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
            Inicio
          </Link>

          <div className="mb-2 flex items-center gap-4">
            <span className="h-px w-5 bg-rose-300" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-rose-500">
              D&apos;Modas J&amp;Y Cosmetics
            </span>
          </div>

          <h1 className="font-display text-4xl font-light italic text-stone-900 md:text-5xl">
            Contacto
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-stone-500">
            Estamos aquí para ayudarte. Escríbenos cuando quieras.
          </p>
        </div>
      </header>

      {/* ── Opciones de contacto ── */}
      <main className="mx-auto max-w-3xl px-6 py-14">
        <div className="grid gap-5 sm:grid-cols-2">

          {/* WhatsApp */}
          {whatsappUrl ? (
            <div className="rounded-2xl border border-rose-100/80 bg-white p-7 shadow-sm">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#e9faf0]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-[#25d366]"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </div>
              <h2 className="font-display mb-2 text-2xl font-light italic text-stone-900">
                WhatsApp
              </h2>
              <p className="mb-5 text-sm leading-relaxed text-stone-500">
                Escríbenos directamente y te atenderemos lo antes posible.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-[#20bc5a]"
              >
                Contactar por WhatsApp
              </a>
            </div>
          ) : null}

          {/* Instagram */}
          <div className="rounded-2xl border border-rose-100/80 bg-white p-7 shadow-sm">
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-rose-50">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-rose-500"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
              </svg>
            </div>
            <h2 className="font-display mb-2 text-2xl font-light italic text-stone-900">
              Instagram
            </h2>
            <p className="mb-1 text-sm text-stone-500">Síguenos en Instagram</p>
            <p className="mb-5 text-sm font-medium text-stone-700">@d.modas_j.y</p>
            <a
              href="https://instagram.com/d.modas_j.y"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-rose-200 px-5 py-2.5 text-sm font-medium text-rose-700 transition-all hover:bg-rose-600 hover:border-rose-600 hover:text-white"
            >
              Ver Instagram
            </a>
          </div>

        </div>

        {/* Navegación secundaria */}
        <nav className="mt-10 flex flex-wrap gap-4 border-t border-rose-100/60 pt-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-400 transition-colors hover:text-rose-700"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
            Volver al inicio
          </Link>
          <Link
            href="/catalogo"
            className="text-sm font-medium text-stone-400 transition-colors hover:text-rose-700"
          >
            Ir al catálogo →
          </Link>
        </nav>

      </main>
    </div>
  );
}
