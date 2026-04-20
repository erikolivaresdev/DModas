"use client";

import { useState } from "react";

type Props = {
  src: string | null;
  alt: string;
};

export default function ProductImage({ src, alt }: Props) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return <Placeholder />;
  }

  return (
    <img
      src={src}
      alt={alt}
      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
      onError={() => setFailed(true)}
    />
  );
}

function Placeholder() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-rose-50 via-white to-pink-50">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        className="h-8 w-8 text-rose-200"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M16 0 L17.6 14.4 L32 16 L17.6 17.6 L16 32 L14.4 17.6 L0 16 L14.4 14.4 Z" />
        <circle cx="16" cy="16" r="2.5" fill="white" />
      </svg>
      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-rose-300">
        Sin imagen
      </span>
    </div>
  );
}
