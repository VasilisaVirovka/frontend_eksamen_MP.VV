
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
          src={bottomLine}
          alt=""
          className="mt-2 h-auto w-32 object-contain"
          priority
        />
      </div>

      <div className="grid w-full grid-cols-1 gap-0 sm:auto-rows-[128px] sm:grid-cols-12">

        {photos.map((photo, index) => (
          <div
            key={photo.id}
            className={`col-span-1 w-full overflow-hidden ${desktopLayouts[index]}`}
          >
            <Image
              src={`${API_URL}${photo.asset.url}`}
              alt={photo.asset.alt || "Night Club Gallery"}
              width={photo.asset.width}
              height={photo.asset.height}
              className="h-auto w-full object-cover sm:h-full"
              sizes="100vw"
            />
          </div>
        ))}

      </div>
    </section>
  );
}

