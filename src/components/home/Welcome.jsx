
"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "motion/react";

import Rectangle1 from "@/assets/home/Rectangle_1.png";
import Rectangle2 from "@/assets/home/Rectangle_2.png";
import Rectangle3 from "@/assets/home/Rectangle_3.png";
import pinkLine from "../../assets/header/pink_line.svg";

const offerings = [
  {
    image: Rectangle1,
    alt: "Bordopdækning i Nightclub",
    title: "NIGHT CLUB",
  },
  {
    image: Rectangle2,
    alt: "Madservering i Nightclub",
    title: "RESTAURANT",
  },
  {
    image: Rectangle3,
    alt: "Gæster i Nightclub",
    title: "BAR",
  },
];

export default function Welcome() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section className="bg-[var(--color-black)] px-6 py-12">
      <div className="mx-auto max-w-[1060px]">
        <div className="mb-8 flex flex-col items-center">
          <h2 className="text-center text-base font-semibold tracking-widest text-[var(--color-white)]">
            WELCOME IN NIGHTCLUB
          </h2>

          <Image
            src={pinkLine}
            alt=""
            className="mt-2 h-auto w-[130px] object-contain"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {offerings.map((offering, index) => {
            const isActive = activeIndex === index;

            return (
              <motion.button
                key={offering.title}
                type="button"
                onClick={() =>
                  setActiveIndex(isActive ? null : index)
                }
                onMouseLeave={() => setActiveIndex(null)}
                aria-pressed={isActive}
                aria-label={`${offering.title} - show information`}
                className="group relative block w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]"
                initial="inactive"
                animate={isActive ? "active" : "inactive"}
                whileHover="active"
              >
                <Image
                  src={offering.image}
                  alt={offering.alt}
                  className="h-full w-full object-cover"
                />

                <motion.div
                  variants={{
                    inactive: { opacity: 0 },
                    active: { opacity: 0.7 },
                  }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 bg-black"
                />

                <motion.div
                  variants={{
                    inactive: { y: -35, opacity: 0 },
                    active: { y: 0, opacity: 1 },
                  }}
                  transition={{ duration: 0.55, delay: 0.15 }}
                  className="absolute left-[10%] right-[10%] top-[15%] h-px bg-[var(--color-primary)]"
                />

                <motion.div
                  variants={{
                    inactive: { y: 35, opacity: 0 },
                    active: { y: 0, opacity: 1 },
                  }}
                  transition={{ duration: 0.55, delay: 0.15 }}
                  className="absolute bottom-[15%] left-[10%] right-[10%] h-px bg-[var(--color-primary)]"
                />

                <motion.span
                  variants={{
                    inactive: { opacity: 0, y: 12 },
                    active: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.5, delay: 0.55 }}
                  className="absolute inset-0 flex items-center justify-center px-4 text-center text-lg font-semibold tracking-[0.15em] text-white"
                >
                  {offering.title}
                </motion.span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
