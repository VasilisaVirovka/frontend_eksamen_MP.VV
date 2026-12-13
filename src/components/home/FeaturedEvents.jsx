
import FeaturedEventsClient from "./FeaturedEventsClient";

const API_URL = "https://backend-eksamen-mp-vv.onrender.com";

export default async function FeaturedEvents() {
  let events = [];
  let error = false;

  try {
    const response = await fetch(`${API_URL}/events`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Could not fetch events");
    }

    const data = await response.json();

    events = data.filter((event) => event.isFeatured === true);
  } catch (err) {
    console.error("Error fetching featured events:", err);
    error = true;
  }

  return <FeaturedEventsClient events={events} error={error} />;
}


