// === EVENT LINEUP COMPONENT ===

export default function EventLineup({ lineup }) {
  // Do not render an empty lineup
  if (!lineup?.length) return null;

  return (
    <section aria-labelledby="lineup-heading">

      {/* Section heading */}

      <h2
        id="lineup-heading"
        className="mb-6 text-left text-2xl font-medium uppercase"
      >
        Lineup
      </h2>

      {/* List of artists */}

      <ul className="space-y-4">
        {lineup.map((artist, index) => (
          <li
            key={`${artist}-${index}`}
            className="border-b border-white/10 pb-3 text-gray-200"
          >
            {artist}
          </li>
        ))}
      </ul>

    </section>
  );
}