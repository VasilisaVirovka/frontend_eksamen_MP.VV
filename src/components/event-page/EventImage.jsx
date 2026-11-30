import Image from "next/image";

// === EVENT IMAGE ===

export default function EventImage({ event, baseUrl }) {

  if (!event.heroAsset?.url) {
    return null;
  }

  return (
    <figure className="relative mb-10 aspect-[1170/500] overflow-hidden">
      <Image
        src={`${baseUrl}${event.heroAsset.url}`}
        alt={event.heroAsset.alt || event.title}
        fill
        sizes="(max-width: 768px) 90vw, 1440px"
        className="object-cover image-reveal"
      />
    </figure>
  );
}