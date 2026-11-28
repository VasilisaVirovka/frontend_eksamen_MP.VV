
"use client";

import Image from "next/image";
import bottomLine from "../../assets/header/bottom_line.webp";

import { useEffect, useState } from "react";
import Link from "next/link";

const API_URL = "https://backend-eksamen-mp-vv.onrender.com";

export default function FeaturedEvents() {
  const [events, setEvents] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Fetch featured events from API
  useEffect(() => {
    async function fetchFeaturedEvents() {
      try {
        const response = await fetch(`${API_URL}/events`);

        if (!response.ok) {
          throw new Error("Could not fetch events");
        }

        const data = await response.json();

        const featuredEvents = data.filter(
          (event) => event.isFeatured === true
        );

        setEvents(featuredEvents);
      } catch (error) {
        console.error("Error fetching featured events:", error);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    fetchFeaturedEvents();
  }, []);

  // Format event date and time
  function formatEventDate(dateString) {
    const date = new Date(dateString);

    const dateFormatted = date.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      timeZone: "Europe/Copenhagen",
    });

    const timeFormatted = date.toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Europe/Copenhagen",
    });

    return `${dateFormatted} - ${timeFormatted}`;
  }

  // Move to selected event
  function handleSlide(index) {
    setActiveIndex(index);
  }

  // Render event card
  function renderEventCard(event) {
    const imageUrl = event.asset?.url
      ? event.asset.url.startsWith("http")
        ? event.asset.url
        : `${API_URL}${event.asset.url}`
      : null;

    return (
      <article
        key={event.id}
        className="w-full min-w-0 overflow-hidden"
      >
        {/* Event image */}
        <Link
          href={`/events/${event.slug}`}
          aria-label={`View ${event.title}`}
          className="block aspect-[5/3] overflow-hidden"
        >
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={event.asset?.alt || event.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-[var(--color-black)] text-sm text-[var(--color-white)]">
              Image unavailable
            </div>
          )}
        </Link>

        {/* Event information bar */}
        <Link
          href={`/booking?eventId=${event.id}`}
          className="flex min-h-[35px] items-center justify-between gap-2 bg-[var(--color-primary)] px-3 py-2 text-[11px] text-[var(--color-white)] sm:min-h-[25px] sm:py-1 sm:text-[10px]"
        >
          <span className="min-w-0 font-medium">
            {event.title}
          </span>

          <span className="shrink-0">
            {formatEventDate(event.date)}
          </span>
        </Link>
      </article>
    );
  }

  return (
    <section className="bg-[var(--color-black)] px-5 py-10 sm:px-8 sm:py-8">
      <div className="mx-auto max-w-[1060px]">

        {/* Section heading */}
        <div className="mb-7 flex flex-col items-center sm:mb-8">
          <h2 className="text-center text-2xl font-semibold tracking-[0.08em] text-[var(--color-white)] sm:text-xl">
            FEATURED EVENTS
          </h2>

          {/* Decorative line */}
        
<Image
  src={bottomLine}
  alt=""
  className="mt-2 h-auto w-40 object-contain"
  priority
/>

        </div>

        {/* Loading state */}
        {loading && (
          <p className="py-8 text-center text-sm text-[var(--color-white)]">
            Loading events...
          </p>
        )}

        {/* Error state */}
        {error && (
          <p className="py-8 text-center text-sm text-[var(--color-white)]">
            Could not load events.
          </p>
        )}

        {/* Events */}
        {!loading && !error && events.length > 0 && (
          <>
            {/* Mobile carousel: one event at a time */}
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

            {/* Desktop grid: two events side by side */}
            <div className="hidden grid-cols-2 gap-3 sm:grid">
              {events.map((event) => renderEventCard(event))}
            </div>

            {/* Mobile carousel indicators */}
            {events.length > 1 && (
              <div className="mt-6 flex justify-center gap-2 sm:hidden">
                {events.map((event, index) => (
                  <button
                    key={event.id}
                    type="button"
                    onClick={() => handleSlide(index)}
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

        {/* Empty state */}
        {!loading && !error && events.length === 0 && (
          <p className="py-8 text-center text-sm text-[var(--color-white)]">
            No featured events available.
          </p>
        )}
      </div>
    </section>
  );
}

