export default function EventAbout({ event }) {
  return (
    <section
      aria-labelledby="about-event-heading"
      className="w-full border-t border-white/20 pt-10 md:pt-14"
    >
      <h2
        id="about-event-heading"
        className="mb-6 text-left text-2xl font-medium uppercase md:text-3xl"
      >
        About the Event
      </h2>

      {/* === EVENT DESCRIPTION === */}
      {event.description && (
        <p className="mb-8 text-lg leading-relaxed text-white">
          {event.description}
        </p>
      )}

      {/* === EVENT CONTENT === */}
      <div className="columns-1 gap-10 lg:columns-2 lg:gap-16">
        {event.content
          ?.split("\n\n")
          .filter(Boolean)
          .map((paragraph, index) => (
            <p
              key={index}
              className="mb-5 leading-8 text-gray-300"
            >
              {paragraph}
            </p>
          ))}
      </div>
    </section>
  );
}