export default function EventLineup({ lineup }) {
  // Viser kun sektionen, hvis der findes artister.
  if (!lineup?.length) {
    return null;
  }

  return (
    <section aria-labelledby="lineup-heading">
      <h2
        id="lineup-heading"
        className="mb-6 text-left text-2xl font-medium uppercase"
      >
        Lineup
      </h2>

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