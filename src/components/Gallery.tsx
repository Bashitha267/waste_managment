"use client";

import Image from "next/image";
import { useRef, useState } from "react";

// Placeholder illustrations: replace with approved company photographs and update the alt text.
const photos = [
  { src: "/images/gallery-bins.svg", alt: "Illustration of colour-coded waste segregation bins" },
  { src: "/images/gallery-records.svg", alt: "Illustration of a collection record checklist" },
  { src: "/images/gallery-truck.svg", alt: "Illustration of a waste collection vehicle" },
  { src: "/images/gallery-team.svg", alt: "Illustration of a collection team in safety equipment" },
];

export function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(photos[0]);

  return (
    <>
      <ul className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {photos.map((photo) => (
          <li key={photo.src}>
            <button
              type="button"
              className="group block w-full cursor-zoom-in overflow-hidden rounded-lg"
              aria-label={`Enlarge: ${photo.alt}`}
              onClick={() => {
                setCurrent(photo);
                dialog.current?.showModal();
              }}
            >
              <Image src={photo.src} alt={photo.alt} width={600} height={480} className="aspect-5/4 w-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </button>
          </li>
        ))}
      </ul>
      <dialog ref={dialog} aria-label="Enlarged picture" className="m-auto w-[min(92vw,56rem)] rounded-lg bg-white p-3 backdrop:bg-ink/80" onClick={() => dialog.current?.close()}>
        <Image src={current.src} alt={current.alt} width={600} height={480} className="h-auto w-full rounded" />
        <button type="button" className="btn-primary mt-3 w-full">Close</button>
      </dialog>
    </>
  );
}
