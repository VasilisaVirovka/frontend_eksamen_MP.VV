// === EVENT SCHEDULE COMPONENT ===

export default function EventSchedule({ schedule }) {
  // Do not render an empty schedule
  if (!schedule?.length) return null;

  return (
    <section aria-labelledby="schedule-heading">

      {/* Section heading */}

      <h2
        id="schedule-heading"
        className="mb-6 text-left text-2xl font-medium uppercase"
      >
        Schedule
      </h2>

      {/* Chronological event schedule */}

      <ol className="space-y-1">
        {schedule.map((item, index) => (
          <li
            key={`${item.time}-${index}`}
            className="
              flex items-start gap-5
              border-b border-white/10
              py-3
            "
          >
            <span className="w-14 shrink-0 font-medium text-white">
              {item.time}
            </span>

            <span className="text-gray-300">
              {item.label}
            </span>
          </li>
        ))}
      </ol>

    </section>
  );
}