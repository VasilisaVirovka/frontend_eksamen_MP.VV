
import Image from "next/image";

import heroBackground from "../../assets/header/header_bg_2.webp";
import HeroAnimation from "./HeroAnimation";

export default function Hero() {
  return (
    <section className="relative flex min-h-[420px] w-full items-center justify-center overflow-hidden md:min-h-[600px]">
      {/* Hero background */}
      <Image
        src={heroBackground}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Dark overlay */}
      <div
        className="absolute inset-0 bg-[var(--color-black)]/40"
        aria-hidden="true"
      />

      {/* Animated content */}
      <HeroAnimation />
    </section>
  );
}
