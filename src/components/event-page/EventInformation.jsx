import EventInfoItem from "./EventInfoItem";

import {
  formatEventDate,
  formatEventTime,
} from "@/utils/formatEventDate";

// === PRIMARY EVENT INFORMATION ===

export default function EventInformation({ event }) {
  return (
    <section
      aria-label="Event information"
      className="border-b border-white/20 pb-10"
    >
      <dl className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">

        {/* Event date */}

        <EventInfoItem label="Date">
          <time dateTime={event.date}>
            {formatEventDate(event.date)}
          </time>
        </EventInfoItem>

        {/* Event time */}

        <EventInfoItem label="Time">
          <time dateTime={event.date}>
            {formatEventTime(event.date)}
          </time>
        </EventInfoItem>

        {/* Doors open */}

        <EventInfoItem label="Doors Open">
          <time dateTime={event.doorsOpen}>
            {formatEventTime(event.doorsOpen)}
          </time>
        </EventInfoItem>

        {/* Event location */}

        <EventInfoItem label="Location">
          {event.location}
        </EventInfoItem>

      </dl>
    </section>
  );
}