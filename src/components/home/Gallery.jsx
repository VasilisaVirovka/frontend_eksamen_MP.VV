
import Image from "next/image";
import pinkLine from "../../assets/header/pink_line.svg";
import GalleryClient from "./GalleryClient";

const API_URL = "https://backend-eksamen-mp-vv.onrender.com";

export default async function Gallery() {
  let photos = [];

  try {
    const response = await fetch(`${API_URL}/gallery`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Kunne ikke hente billeder fra galleriet");
    }

    const data = await response.json();
    photos = data.slice(0, 7);
  } catch (error) {
    console.error("Fejl ved hentning af gallery:", error);
  }

  return (
    <section className="w-full overflow-hidden bg-[var(--color-black)] px-0 pb-0 sm:pb-12">
      <div className="flex h-[105px] flex-col items-center pt-1 sm:justify-center sm:pt-0">
        <h2 className="text-center text-[24px] font-semibold leading-[24px] tracking-[0.08em] text-[var(--color-white)] sm:text-[18px] sm:leading-tight">
          <span className="block sm:hidden">
            NIGHT CLUB
            <br />
            GALLERY
          </span>

          <span className="hidden sm:block">
            NIGHT CLUB GALLERY
          </span>
        </h2>

        <Image
          src={pinkLine}
          alt=""
          className="mt-2 h-auto w-32 object-contain"
          priority
        />
      </div>

      <GalleryClient photos={photos} />
    </section>
  );
}


