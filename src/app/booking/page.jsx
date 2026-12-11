
import PageHero from "../../components/global/PageHero.jsx";
import BookingContent from "../../components/booking/BookingContent.jsx";

import {
  getEvents,
  getEventReservations,
} from "@/lib/bookingApi";

function isEventBookable(event) {
  if (!event) return false;

  const date = event.doorsOpen ?? event.date;

  if (!date || Number.isNaN(Date.parse(date))) {
    return false;
  }

  return new Date(date) > new Date();
}

async function getBookingData(requestedEventId) {
let events;

  try {
    const data = await getEvents();

    if (!Array.isArray(data)) {
      throw new Error("Invalid event data.");
    }

    events = data;
  } catch (error) {
    console.error("Could not load events:", error);

    return {
      events: [],
      selectedEventId: requestedEventId,
      reservations: [],
      eventsError: "Could not load events.",
      reservationsError: "",
    };
  }

  const upcomingEvents = events
    .filter(isEventBookable)
    .sort(
      (a, b) =>
        new Date(a.doorsOpen ?? a.date) -
        new Date(b.doorsOpen ?? b.date)
    );

  const defaultEvent = upcomingEvents[0] ?? null;

  const selectedEvent = requestedEventId
    ? events.find(
        (event) => String(event.id) === requestedEventId
      )
    : defaultEvent;

  // If there is no event in the URL and no upcoming event,
  // the client will use the demo event.
  const selectedEventId = requestedEventId
    || (defaultEvent ? String(defaultEvent.id) : "demo-event");

  let reservations = [];
  let reservationsError = "";

  if (selectedEvent && isEventBookable(selectedEvent)) {
    try {
      const data = await getEventReservations(selectedEvent.id);

      if (!Array.isArray(data)) {
        throw new Error("Invalid reservation data.");
      }

      reservations = data;
    } catch (error) {
      console.error("Could not load reservations:", error);
      reservationsError = "Could not load table availability.";
    }
  }

  return {
    events,
    selectedEventId,
    reservations,
    eventsError: "",
    reservationsError,
  };
}

export default async function BookTable({ searchParams }) {
  const params = await searchParams;
  const requestedEventId = params?.eventId ?? "";

  const {
    events,
    selectedEventId,
    reservations,
    eventsError,
    reservationsError,
  } = await getBookingData(requestedEventId);

  return (
    <main>
      <PageHero title="Book Table" showLine />

      <section className="container-content">
        <BookingContent
          initialEvents={events}
          initialReservations={reservations}
          initialSelectedEventId={selectedEventId}
          eventsError={eventsError}
          reservationsError={reservationsError}
        />
      </section>
    </main>
  );
}
