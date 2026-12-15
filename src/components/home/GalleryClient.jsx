
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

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

export default function GalleryClient({ photos }) {
  const [activePhoto, setActivePhoto] = useState(null);

  function getImageUrl(photo) {
    const url = photo.asset.url;

    return url.startsWith("http") ? url : `${API_URL}${url}`;
  }

  function showPrevious() {
    setActivePhoto((current) => {
      const currentIndex = photos.findIndex(
        (photo) => photo.id === current.id
      );

      const previousIndex =
        (currentIndex - 1 + photos.length) % photos.length;

      return photos[previousIndex];
    });
  }

  function showNext() {
    setActivePhoto((current) => {
      const currentIndex = photos.findIndex(
        (photo) => photo.id === current.id
      );

      const nextIndex = (currentIndex + 1) % photos.length;

      return photos[nextIndex];
    });
  }

  useEffect(() => {
    if (!activePhoto) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setActivePhoto(null);
      }

      if (event.key === "ArrowLeft") {
        showPrevious();
      }

      if (event.key === "ArrowRight") {
        showNext();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activePhoto, photos]);

  return (
    <>
      <div className="grid w-full grid-cols-1 gap-0 sm:auto-rows-[128px] sm:grid-cols-12">
        {photos.map((photo, index) => (
          <motion.button
            key={photo.id}
            type="button"
            onClick={() => setActivePhoto(photo)}
            aria-label={`Open image ${index + 1} in gallery`}
            className={`col-span-1 w-full overflow-hidden ${desktopLayouts[index]}`}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            whileHover={{ scale: 1.02 }}
          >
            <Image
              src={getImageUrl(photo)}
              alt={photo.asset.alt || "Night Club Gallery"}
              width={photo.asset.width}
              height={photo.asset.height}
              className="h-auto w-full object-cover transition-transform duration-500 hover:scale-105 sm:h-full"
              sizes="100vw"
            />
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {activePhoto && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePhoto(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Gallery image viewer"
          >
            <button
              type="button"
              onClick={() => setActivePhoto(null)}
              aria-label="Close gallery"
              className="absolute right-5 top-5 z-10 text-3xl text-white transition-colors hover:text-[var(--color-primary)]"
            >
              &times;
            </button>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                showPrevious();
              }}
              aria-label="Previous image"
              className="absolute left-3 z-10 px-3 py-4 text-4xl text-white transition-colors hover:text-[var(--color-primary)] sm:left-8"
            >
              &#8249;
            </button>

            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className="relative flex max-h-[85vh] max-w-[85vw] items-center justify-center"
              onClick={(event) => event.stopPropagation()}
            >
              <Image
                src={getImageUrl(activePhoto)}
                alt={activePhoto.asset.alt || "Night Club Gallery"}
                width={activePhoto.asset.width}
                height={activePhoto.asset.height}
                className="max-h-[85vh] w-auto max-w-[85vw] object-contain"
                sizes="85vw"
              />
            </motion.div>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
              className="absolute right-3 z-10 px-3 py-4 text-4xl text-white transition-colors hover:text-[var(--color-primary)] sm:right-8"
            >
              &#8250;
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
