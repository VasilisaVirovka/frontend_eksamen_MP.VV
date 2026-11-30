import Image from "next/image";
import { baseUrl } from "@/lib/eventApi";

// === EVENT IMAGE COMPONENT ===

export default function EventImage({ heroAsset, title }) {
  // Do not render if no image is available
  if (!heroAsset?.url) return null;

  return (
    <figure className="relative mb-10 aspect-[1170/500] overflow-hidden">
      <Image
        src={`${baseUrl}${heroAsset.url}`}
        alt={heroAsset.alt || title}
        fill
        sizes="(max-width: 768px) 90vw, 1440px"
        className="object-cover"
      />
    </figure>
  );
}