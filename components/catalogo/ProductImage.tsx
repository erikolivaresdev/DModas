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
    <div className="flex h-full w-full flex-col items-center justify-center gap-3">
      <span className="text-[2.5rem] text-muted-rose/50">✦</span>
      <span className="font-mono text-[10px] tracking-[0.05em] text-muted-rose/60">
        imagen del producto
      </span>
    </div>
  );
}
