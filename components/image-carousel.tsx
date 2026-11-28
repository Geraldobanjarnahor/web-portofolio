"use client";

import { useState } from "react";
import Image from "next/image";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function ImageCarousel({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [index, setIndex] = useState(0);
  const total = images.length;

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  return (
    <div>
      <div className="relative aspect-video overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900">
        {total > 0 ? (
          <Image
            key={images[index]}
            src={images[index]}
            alt={`${title} ${index + 1}`}
            fill
            className="object-contain"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-neutral-600">
            Gambar belum ada
          </div>
        )}

        {total > 1 && (
          <>
            <button
              onClick={prev}
              aria-label="Gambar sebelumnya"
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-3 text-white transition-colors hover:bg-red-600"
            >
              <FaChevronLeft />
            </button>
            <button
              onClick={next}
              aria-label="Gambar berikutnya"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-3 text-white transition-colors hover:bg-red-600"
            >
              <FaChevronRight />
            </button>
          </>
        )}
      </div>

      {total > 1 && (
        <div className="mt-4 flex justify-center gap-2">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Gambar ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === index ? "w-6 bg-red-600" : "w-2 bg-neutral-600"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}