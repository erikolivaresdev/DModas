import Link from "next/link";

const whatsappPhone = process.env.NEXT_PUBLIC_WHATSAPP_PHONE;
const whatsappMessage = "Hola, me gustaría recibir información sobre sus productos";
const whatsappUrl = whatsappPhone
  ? `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(whatsappMessage)}`
  : null;

export default function ContactoPage() {
  return (
    <div className="min-h-screen pt-[68px]">

      {/* ── Cabecera ── */}
      <header className="border-b border-warm/8 bg-white px-6 py-16 md:px-16 lg:px-20">
        <div className="mx-auto max-w-3xl">
          <div className="mb-4 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-muted-rose">
            <span className="h-px w-8 bg-muted-rose" />
            Estamos aquí para ayudarte
          </div>
          <h1 className="font-display text-[clamp(36px,5vw,60px)] font-light text-warm">
            Contacto
          </h1>
        </div>
      </header>

      {/* ── Split panel ── */}
      <div className="grid md:grid-cols-2">

        {/* Dark panel — info */}
        <div
          className="flex flex-col justify-center px-8 py-16 text-white md:px-14"
          style={{ background: "linear-gradient(145deg, #3d2c26 0%, #5a3f38 100%)" }}
        >
          <h2 className="font-display mb-4 text-[32px] font-light text-white">
            Hablemos
          </h2>
          <p className="mb-12 max-w-sm text-[15px] leading-[1.8] text-white/65">
            Escríbenos y te responderemos a la brevedad con toda la información
            que necesites sobre nuestros productos.
          </p>

          {/* Instagram */}
          <div className="mb-6 flex items-center gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4.5 w-4.5"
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
            <div>
              <p className="mb-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-white/40">
                Instagram
              </p>
              <p className="text-[15px] text-white/90">@d.modas_j.y</p>
            </div>
          </div>

          {/* Síguenos box */}
          <div className="mt-8 rounded-[18px] border border-white/10 bg-white/7 p-6">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.1em] text-white/40">
              Síguenos
            </p>
            <a
              href="https://instagram.com/d.modas_j.y"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 text-[15px] text-white/85 transition-colors hover:text-white"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 shrink-0"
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
              @d.modas_j.y
            </a>
          </div>
        </div>

        {/* Light panel — actions */}
        <div className="flex flex-col justify-center bg-white px-8 py-16 md:px-14">
          <h2 className="font-display mb-8 text-[28px] font-light text-warm">
            Escríbenos
          </h2>

          <div className="space-y-5">
            {/* WhatsApp */}
            {whatsappUrl && (
              <div className="rounded-[18px] border border-blush bg-blush/60 p-6">
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e9faf0]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4.5 w-4.5 text-[#25d366]"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </div>
                  <h3 className="font-display text-[20px] font-medium text-warm">WhatsApp</h3>
                </div>
                <p className="mb-5 text-[13px] leading-relaxed text-warm-light">
                  Escríbenos directamente y te atenderemos lo antes posible.
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[18px] bg-[#25d366] px-6 py-3 text-[13px] font-semibold uppercase tracking-[0.04em] text-white transition-all hover:bg-[#20bc5a] hover:shadow-[0_4px_16px_rgba(37,211,102,0.35)]"
                >
                  Contactar por WhatsApp
                </a>
              </div>
            )}

            {/* Instagram */}
            <div className="rounded-[18px] border border-blush bg-blush/60 p-6">
              <div className="mb-3 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blush">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4.5 w-4.5 text-accent"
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
                <h3 className="font-display text-[20px] font-medium text-warm">Instagram</h3>
              </div>
              <p className="mb-1 text-[13px] text-warm-light">Síguenos en Instagram</p>
              <p className="mb-5 text-[14px] font-medium text-warm">@d.modas_j.y</p>
              <a
                href="https://instagram.com/d.modas_j.y"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[18px] border-[1.5px] border-accent px-6 py-3 text-[13px] font-semibold uppercase tracking-[0.04em] text-accent transition-all hover:bg-accent hover:text-white"
              >
                Ver Instagram
              </a>
            </div>
          </div>

          {/* Navigation links */}
          <div className="mt-10 flex flex-wrap gap-4 border-t border-warm/8 pt-8">
            <Link
              href="/"
              className="text-[13px] font-medium text-muted-rose transition-colors hover:text-accent"
            >
              ← Inicio
            </Link>
            <Link
              href="/catalogo"
              className="text-[13px] font-medium text-muted-rose transition-colors hover:text-accent"
            >
              Ir al catálogo →
            </Link>
          </div>
        </div>
      </div>

    </div>
  );
}
