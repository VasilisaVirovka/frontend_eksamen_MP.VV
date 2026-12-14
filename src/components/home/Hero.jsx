
import Image from "next/image";

import heroBackground1 from "../../assets/header/header_bg_1.jpg";
import heroBackground2 from "../../assets/header/header_bg_2.webp";
import HeroAnimation from "./HeroAnimation";

export default function Hero() {
  return (
    <section className="relative flex min-h-[420px] w-full items-center justify-center overflow-hidden md:min-h-[600px]">

      {/* Hero background – image 1 */}
      <Image
        src={heroBackground1}
        alt=""
        fill
        priority
        sizes="100vw"
        className="hero-slide hero-slide-first object-cover object-center"
      />

      {/* Hero background – image 2 */}
      <Image
        src={heroBackground2}
        alt=""
        fill
        sizes="100vw"
        className="hero-slide hero-slide-second object-cover object-center"
      />

      {/* Dark overlay */}
      <div
        className="absolute inset-0 z-[1] bg-[var(--color-black)]/40"
        aria-hidden="true"
      />

      {/* Animated content */}
      <div className="relative z-[2]">
        <HeroAnimation />
      </div>
    </section>
  );
}
