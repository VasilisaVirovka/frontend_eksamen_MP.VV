import EventLineup from "./EventLineup";
import EventSchedule from "./EventSchedule";
import EventBookingCard from "./EventBookingCard";

// === EVENT PROGRAM AND BOOKING LAYOUT ===

export default function EventProgram({ event }) {
  return (
    <section
      aria-label="Event program and booking"
      className="
        grid grid-cols-1
        gap-10 py-10
        lg:grid-cols-3
        lg:gap-12 lg:py-14
      "
    >

      {/* Event program */}

      <section
        aria-label="Event program"
        className="
          grid grid-cols-1
          gap-10
          sm:grid-cols-2
          lg:col-span-2
        "
      >

        <EventLineup lineup={event.lineup} />

        <EventSchedule schedule={event.schedule} />

      </section>

      {/* Event details and booking */}

      <EventBookingCard event={event} />

    </section>
  );
}