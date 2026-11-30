
"use client";

import { useEffect, useState } from "react";

import footerBg from "../../assets/footer/footerbg.webp";
import { baseUrl } from "../../lib/eventApi";

function FacebookIcon() {
  return (
    <span className="text-xl font-bold" aria-hidden="true">
      f
    </span>
  );
}

function TwitterIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M22 5.9a8.3 8.3 0 0 1-2.4.7 4.2 4.2 0 0 0 1.8-2.3 8.3 8.3 0 0 1-2.7 1 4.2 4.2 0 0 0-7.2 3.8 11.9 11.9 0 0 1-8.6-4.4 4.2 4.2 0 0 0 1.3 5.6 4.1 4.1 0 0 1-1.9-.5v.1a4.2 4.2 0 0 0 3.4 4.1 4.2 4.2 0 0 1-1.9.1 4.2 4.2 0 0 0 3.9 2.9A8.4 8.4 0 0 1 2.5 19a11.8 11.8 0 0 0 6.4 1.9c7.7 0 11.9-6.4 11.9-11.9v-.5A8.5 8.5 0 0 0 22 5.9Z" />
    </svg>
  );
}

function SnapchatIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2.5c-3.1 0-5.2 2.2-5.2 5.5v2.8c0 .5-.2.8-.6 1.1-.4.3-1 .5-1.6.6-.4.1-.7.4-.6.8.1.4.5.6 1 .7.7.1 1.4.3 1.8.7.3.3.4.7.3 1.1-.1.6-.6 1-1.3 1.3-.5.2-1.1.3-1.7.4-.4.1-.6.4-.5.8.1.4.4.6.8.6.8.1 1.5.3 2 .8.4.4.7.9 1.3 1.1.6.2 1.3.1 2-.2.7-.3 1.4-.5 2.3-.5s1.6.2 2.3.5c.7.3 1.4.4 2 .2.6-.2.9-.7 1.3-1.1.5-.5 1.2-.7 2-.8.4 0 .7-.2.8-.6.1-.4-.1-.7-.5-.8-.6-.1-1.2-.2-1.7-.4-.7-.3-1.2-.7-1.3-1.3-.1-.4 0-.8.3-1.1.4-.4 1.1-.6 1.8-.7.5-.1.9-.3 1-.7.1-.4-.2-.7-.6-.8-.6-.1-1.2-.3-1.6-.6-.4-.3-.6-.6-.6-1.1V8c0-3.3-2.1-5.5-5.2-5.5Z" />
    </svg>
  );
}

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchTestimonials() {
      try {
        const response = await fetch(`${baseUrl}/testimonials`);

        if (!response.ok) {
          throw new Error("Could not load testimonials");
        }

        const data = await response.json();

        setTestimonials(data.slice(0, 3));
      } catch (error) {
        console.error("Error fetching testimonials:", error);
        setError("Testimonials could not be loaded.");
      } finally {
        setLoading(false);
      }
    }

    fetchTestimonials();
  }, []);

  function changeTestimonial(index) {
    setCurrentIndex(index);
  }

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section
      className="relative overflow-hidden bg-cover bg-center bg-no-repeat px-5 py-14 text-white sm:px-8 sm:py-16"
      style={{ backgroundImage: `url(${footerBg.src})` }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/80" />

      {/* Testimonial content */}
      <div className="relative z-10 mx-auto flex min-h-[420px] max-w-4xl flex-col items-center justify-center text-center sm:min-h-[340px]">

        {loading && (
          <p className="text-sm text-white/80">
            Loading testimonials...
          </p>
        )}

        {!loading && error && (
          <p className="text-sm text-white/80">
            {error}
          </p>
        )}

        {!loading && !error && testimonials.length === 0 && (
          <p className="text-sm text-white/80">
            No testimonials available.
          </p>
        )}

        {!loading && !error && currentTestimonial && (
          <>
            {/* Customer portrait */}
            <img
              src={`${baseUrl}${currentTestimonial.asset.url}`}
              alt={currentTestimonial.asset.alt}
              width={170}
              height={170}
              className="mb-4 h-[152px] w-[152px] object-cover sm:mb-4 sm:h-[106px] sm:w-[106px]"
            />

            {/* Customer name */}
            <h2 className="mb-3 text-base font-medium uppercase tracking-[0.08em] sm:mb-2 sm:text-sm">
              {currentTestimonial.name}
            </h2>

            {/* Testimonial text */}
            <p className="mb-7 max-w-[550px] text-sm leading-[1.8] text-white/90 sm:mb-4 sm:text-[11px] sm:leading-[1.8]">
              {currentTestimonial.content}
            </p>

            {/* Social media links */}
            <div className="mb-8 flex items-center justify-center gap-4 sm:mb-7 sm:gap-3">
              {currentTestimonial.facebook && (
                <a
                  href={currentTestimonial.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="flex h-9 w-9 items-center justify-center border border-white text-white transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] focus-visible:outline-2 focus-visible:outline-[var(--color-primary)] sm:h-6 sm:w-6"
                >
                  <FacebookIcon />
                </a>
              )}

              {currentTestimonial.twitter && (
                <a
                  href={currentTestimonial.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter"
                  className="flex h-9 w-9 items-center justify-center border border-white text-white transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] focus-visible:outline-2 focus-visible:outline-[var(--color-primary)] sm:h-6 sm:w-6"
                >
                  <TwitterIcon />
                </a>
              )}

              {/* Snapchat icon */}
              <span
                aria-label="Snapchat"
                className="flex h-9 w-9 items-center justify-center border border-white text-white sm:h-6 sm:w-6"
              >
                <SnapchatIcon />
              </span>
            </div>

            {/* Slideshow indicators */}
            <div
              className="flex items-center justify-center gap-2"
              aria-label="Choose testimonial"
            >
              {testimonials.map((testimonial, index) => (
                <button
                  key={testimonial.id}
                  type="button"
                  onClick={() => changeTestimonial(index)}
                  aria-label={`Show testimonial ${index + 1}`}
                  aria-current={
                    currentIndex === index ? "true" : undefined
                  }
                  className={`h-3 w-3 transition-colors focus-visible:outline-2 focus-visible:outline-white ${
                    currentIndex === index
                      ? "bg-[var(--color-primary)]"
                      : "bg-white"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
