"use client";

import Image from "next/image";
import { useState } from "react";
import { images, videos } from "@/lib/images";

const gallery = [
  {
    type: "video",
    src: videos.productReveal,
    poster: images.package,
    label: "Product reveal",
    fit: "cover",
  },
  { type: "image", src: images.angled, label: "Angled product", fit: "contain" },
  { type: "image", src: images.flatLay, label: "Flat lay", fit: "cover" },
  {
    type: "image",
    src: images.directions,
    label: "Directions UI",
    fit: "contain",
  },
  {
    type: "image",
    src: images.variant,
    label: "Product variant",
    fit: "contain",
  },
  { type: "image", src: images.inHand, label: "In hand", fit: "cover" },
];

export function ProductGallery() {
  const [active, setActive] = useState(gallery[0]);

  return (
    <div className="grid gap-4">
      <div className="mx-auto aspect-[4/5] w-full max-w-[540px] overflow-hidden rounded-lg border border-line bg-fog p-3 shadow-soft md:p-5">
        <div className="relative h-full w-full overflow-hidden rounded-md">
          {active.type === "video" ? (
            <video
              src={active.src}
              poster={active.poster}
              autoPlay
              muted
              loop
              playsInline
              aria-label={active.label}
              className="h-full w-full object-cover"
            />
          ) : (
            <Image
              src={active.src}
              alt={active.label}
              fill
              sizes="(min-width: 1024px) 540px, 100vw"
              className={
                active.fit === "cover" ? "object-cover" : "object-contain"
              }
              priority
            />
          )}
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
        {gallery.map((item) => (
          <button
            key={item.src}
            type="button"
            aria-label={`Show ${item.label}`}
            onClick={() => setActive(item)}
            className={`relative aspect-square overflow-hidden rounded-md border bg-fog p-2 transition-colors duration-300 ${
              active.src === item.src ? "border-ink" : "border-line"
            }`}
          >
            <div className="relative h-full w-full overflow-hidden rounded-[4px]">
              {item.type === "video" ? (
                <video
                  src={item.src}
                  poster={item.poster}
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-hidden="true"
                  className="h-full w-full object-cover"
                />
              ) : (
                <Image
                  src={item.src}
                  alt=""
                  fill
                  sizes="150px"
                  className="object-cover"
                />
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
