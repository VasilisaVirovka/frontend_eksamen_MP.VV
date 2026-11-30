import PageHero from "../../../components/global/PageHero.jsx";
import CommentSection from "../../../components/comments/CommentSection.jsx";

import EventImage from "../../../components/event-page/EventImage.jsx";
import EventInformation from "../../../components/event-page/EventInformation.jsx";
import EventProgram from "../../../components/event-page/EventProgram.jsx";
import EventBookingCard from "../../../components/event-page/EventBookingCard.jsx";
import EventAbout from "../../../components/event-page/EventAbout.jsx";

const baseUrl =
  "https://backend-eksamen-mp-vv.onrender.com";

// === EVENT DETAILS PAGE ===
export default async function EventDetails({ params }) {
  const { id } = await params;

  // === FETCH EVENT DATA ===
  const response = await fetch(`${baseUrl}/events/${id}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Kunne ikke hente eventet");
  }

  const event = await response.json();

  // === PAGE ===
  return (
    <main>
      <PageHero title={event.title} showLine />

      <article className="container-content py-10 text-white md:py-14">
        <EventImage event={event} baseUrl={baseUrl} />

        <EventInformation event={event} />

        {/* === EVENT PROGRAM AND BOOKING === */}
        <section
          aria-label="Event program and booking"
          className="
            grid grid-cols-1
            gap-10 py-10
            lg:grid-cols-3
            lg:gap-12 lg:py-14
          "
        >
          <EventProgram event={event} />

          <EventBookingCard event={event} />
        </section>

        <EventAbout event={event} />

        <CommentSection eventId={event.id} />
      </article>
    </main>
  );
}