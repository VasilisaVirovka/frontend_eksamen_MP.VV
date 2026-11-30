import PageHero from "@/components/global/PageHero";

import EventImage from "@/components/event-page/EventImage";
import EventInformation from "@/components/event-page/EventInformation";
import EventProgram from "@/components/event-page/EventProgram";
import EventAbout from "@/components/event-page/EventAbout";

import { getEventById } from "@/lib/eventApi";

// === EVENT DETAILS PAGE ===

export default async function EventDetails({ params }) {
  const { id } = await params;

  // === FETCH EVENT DATA ===

  const event = await getEventById(id);

  return (
    <main>

      {/* === PAGE HERO === */}

      <PageHero title={event.title} showLine />

      <article className="container-content py-10 text-white md:py-14">

        {/* === EVENT IMAGE === */}

        <EventImage
          heroAsset={event.heroAsset}
          title={event.title}
        />

        {/* === PRIMARY EVENT INFORMATION === */}

        <EventInformation event={event} />

        {/* === EVENT PROGRAM AND BOOKING === */}

        <EventProgram event={event} />

        {/* === ABOUT THE EVENT === */}

        <EventAbout
          description={event.description}
          content={event.content}
        />

      </article>

    </main>
  );
}