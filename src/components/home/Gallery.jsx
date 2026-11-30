
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import bottomLine from "../../assets/header/bottom_line.webp";

const API_URL = "https://backend-eksamen-mp-vv.onrender.com";

const desktopLayouts = [
  "sm:col-span-3",
  "sm:col-span-2",
  "sm:col-span-4",
  "sm:col-span-3",
  "sm:col-span-3",
  "sm:col-span-4",
  "sm:col-span-5",
];

export default function Gallery() {
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    async function fetchGallery() {
      try {
        const response = await fetch(`${API_URL}/gallery`);

        if (!response.ok) {
          throw new Error("Kunne ikke hente billeder fra galleriet");
        }

        const data = await response.json();
        setPhotos(data.slice(0, 7));
      } catch (error) {
        console.error("Fejl ved hentning af gallery:", error);
      }
    }

    fetchGallery();
  }, []);

  return (
    <section className="bg-[var(--color-black)] px-0 pb-0 sm:pb-12">
      <div className="mx-auto max-w-7xl">
        {/* Gallery heading */}
        <div className="flex h-[105px] flex-col items-center pt-1 sm:justify-center sm:pt-0">
          <h2 className="text-center text-[12px] font-semibold leading-[14px] tracking-[0.08em] text-[var(--color-white)] sm:text-[18px] sm:leading-tight">
            {/* Mobile heading */}
            <span className="block sm:hidden">
              NIGHT CLUB
              <br />
              GALLERY
            </span>

            {/* Desktop heading */}
            <span className="hidden sm:block">
              NIGHT CLUB GALLERY
            </span>
          </h2>

          <Image
            src={bottomLine}
            alt=""
            className="mt-2 h-auto w-32 object-contain"
            priority
          />
        </div>

        {/* Gallery images */}
        <div className="grid grid-cols-1 gap-0 sm:auto-rows-[128px] sm:grid-cols-12">
          {photos.map((photo, index) => (
            <div
              key={photo.id}
              className={`col-span-1 overflow-hidden ${desktopLayouts[index]}`}
            >
              <Image
                src={`${API_URL}${photo.asset.url}`}
                alt={photo.asset.alt || "Night Club Gallery"}
                width={photo.asset.width}
                height={photo.asset.height}
                className="h-auto w-full object-cover sm:h-full"
                sizes="(max-width: 640px) 100vw, 33vw"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


