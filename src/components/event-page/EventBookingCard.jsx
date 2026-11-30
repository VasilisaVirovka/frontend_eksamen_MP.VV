import Link from "next/link";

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
      <h2
        id="event-details-heading"
        className="mb-6 text-left text-xl font-medium uppercase"
      >
        Event Details
      </h2>

      <dl className="space-y-5">
        {/* === PRICE === */}
        <div className="flex items-center justify-between gap-4">
          <dt className="text-xs uppercase tracking-wide text-gray-400">
            Price
          </dt>

          <dd className="text-right font-medium">
            {event.price}
          </dd>
        </div>

        {/* === AGE LIMIT === */}
        <div className="flex items-center justify-between gap-4">
          <dt className="text-xs uppercase tracking-wide text-gray-400">
            Age Limit
          </dt>

          <dd className="text-right font-medium">
            {event.ageLimit}
          </dd>
        </div>

        {/* === CATEGORY === */}
        <div className="flex items-center justify-between gap-4">
          <dt className="text-xs uppercase tracking-wide text-gray-400">
            Category
          </dt>

          <dd className="text-right font-medium">
            {event.category}
          </dd>
        </div>
      </dl>

      {/* === BOOKING BUTTON === */}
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