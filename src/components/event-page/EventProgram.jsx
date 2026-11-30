import EventLineup from "./EventLineup.jsx";
import EventSchedule from "./EventSchedule.jsx";

export default function EventProgram({ event }) {
  return (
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
  );
}