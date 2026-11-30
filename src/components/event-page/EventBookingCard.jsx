import Link from "next/link";
import EventInfoItem from "./EventInfoItem";

// === EVENT BOOKING CARD ===

export default function EventBookingCard({ event }) {
  return (
    <aside
      aria-labelledby="event-details-heading"
      className="
        self-start
        border border-white/20
        p-6 md:p-8
      "
    >

      {/* Card heading */}

      <h2
        id="event-details-heading"
        className="mb-6 text-left text-xl font-medium uppercase"
      >
        Event Details
      </h2>

      {/* Additional event information */}

      <dl className="space-y-5">

        <EventInfoItem label="Price" variant="inline">
          {event.price}
        </EventInfoItem>

        <EventInfoItem label="Age Limit" variant="inline">
          {event.ageLimit}
        </EventInfoItem>

        <EventInfoItem label="Category" variant="inline">
          {event.category}
        </EventInfoItem>

      </dl>

      {/* Navigate to booking with the selected event ID */}

      <Link
        href={`/booking?eventId=${event.id}`}
        className="
          mt-8 block w-full
          border border-white
          bg-white px-6 py-4
          text-center text-sm
          font-medium uppercase
          tracking-wide text-black
          transition-colors duration-200
          hover:bg-transparent hover:text-white
          focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-white
        "
      >
        Book Table
      </Link>

    </aside>
  );
}