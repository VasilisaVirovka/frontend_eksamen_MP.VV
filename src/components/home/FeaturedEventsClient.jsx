
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";
import pinkLine from "../../assets/header/pink_line.svg";

const API_URL = "https://backend-eksamen-mp-vv.onrender.com";

export default function FeaturedEventsClient({ events, error }) {
  const [activeIndex, setActiveIndex] = useState(0);

  function formatEventDate(dateString) {
    if (!dateString) return "";

    return new Date(dateString).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "Europe/Copenhagen",
    });
  }

  function formatEventTime(dateString) {
    if (!dateString) return "";

    return new Date(dateString).toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Europe/Copenhagen",
    });
  }

  function renderEventCard(event) {
    const imageUrl = event.asset?.url
      ? event.asset.url.startsWith("http")
        ? event.asset.url
        : `${API_URL}${event.asset.url}`
      : null;

    return (
      <motion.article
        key={event.id}
        className="flex h-full w-full min-w-0 flex-col overflow-hidden bg-[var(--color-black)]"
        whileHover={{ y: -5 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        <Link
          href={`/events/${event.slug}`}
          aria-label={`View ${event.title}`}
          className="group relative block aspect-[5/3] overflow-hidden"
        >
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={event.asset?.alt || event.title}
              fill
              sizes="(max-width: 639px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              unoptimized
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-neutral-900 text-sm text-white">
              Image unavailable
            </div>
          )}

          <motion.div
            className="absolute inset-0 bg-black/50"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
        </Link>

        <div className="flex flex-1 flex-col">
          <div className="flex min-h-[38px] items-center justify-between gap-3 bg-[var(--color-primary)] px-3 py-2 text-[11px] text-white">
            <span className="min-w-0 font-semibold uppercase">
              {event.title}
            </span>

            <time
              dateTime={event.date}
              className="shrink-0 text-right"
            >
              {formatEventDate(event.date)}
            </time>
          </div>

          <div className="flex flex-1 flex-col px-3 py-4 text-white">
            <div className="mb-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-[var(--color-white)]">
              <span>
                TIME: {formatEventTime(event.date)}
              </span>

              {event.doorsOpen && (
                <span>
                  DOORS: {formatEventTime(event.doorsOpen)}
                </span>
              )}
            </div>

            <p className="mb-3 text-xs leading-relaxed text-gray-300">
              {event.excerpt}
            </p>

            <p className="mb-5 text-xs font-medium uppercase tracking-wide text-[var(--color-primary)]">
              {event.location}
            </p>

            <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
              <Link
                href={`/events/${event.slug}`}
                className="border-b border-white px-1 py-2 text-[10px] font-semibold uppercase text-white transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              >
                Read More
              </Link>

              <Link
                href={`/booking?eventId=${event.id}`}
                className="bg-[var(--color-primary)] px-4 py-2 text-[10px] font-bold uppercase text-white transition-all duration-300 hover:brightness-125 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Book Now
              </Link>
            </div>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <section className="bg-[var(--color-black)] px-5 py-10 sm:px-8 sm:py-8">
      <div className="mx-auto max-w-[1060px]">
        <div className="mb-7 flex flex-col items-center sm:mb-8">
          <h2 className="text-center text-2xl font-semibold tracking-[0.08em] text-[var(--color-white)] sm:text-xl">
            FEATURED EVENTS
          </h2>

          <Image
            src={pinkLine}
            alt=""
            className="mt-2 h-auto w-40 object-contain"
            priority
          />
        </div>

        {error && (
          <p className="py-8 text-center text-sm text-white">
            Could not load events.
          </p>
        )}

        {!error && events.length > 0 && (
          <>
            <div className="overflow-hidden sm:hidden">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{
                  transform: `translateX(-${activeIndex * 100}%)`,
                }}
              >
                {events.map((event) => (
                  <div
                    key={event.id}
                    className="w-full min-w-full shrink-0"
                  >
                    {renderEventCard(event)}
                  </div>
                ))}
              </div>
            </div>

            <div className="hidden grid-cols-2 gap-5 sm:grid">
              {events.map((event) => renderEventCard(event))}
            </div>

            {events.length > 1 && (
              <div className="mt-6 flex justify-center gap-2 sm:hidden">
                {events.map((event, index) => (
                  <button
                    key={event.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Show event ${index + 1}: ${event.title}`}
                    aria-current={activeIndex === index}
                    className={`h-[20px] w-[20px] transition-colors duration-300 ${
                      activeIndex === index
                        ? "bg-[var(--color-primary)]"
                        : "bg-[var(--color-white)]"
                    }`}
                  />
                ))}
              </div>
            )}
          </>
        )}

        {!error && events.length === 0 && (
          <p className="py-8 text-center text-sm text-white">
            No featured events available.
          </p>
        )}
      </div>
    </section>
  );
}
