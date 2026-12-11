

import { baseUrl } from "../../lib/eventApi";
import TestimonialsClient from "./TestimonialsClient";

export default async function Testimonials() {
  let testimonials = [];
  let error = "";

  try {
    const response = await fetch(`${baseUrl}/testimonials`);

    if (!response.ok) {
      throw new Error("Could not load testimonials");
    }

    const data = await response.json();

    testimonials = data.slice(0, 3);
  } catch (err) {
    console.error("Error fetching testimonials:", err);
    error = "Testimonials could not be loaded.";
  }

  return (
    <TestimonialsClient
      testimonials={testimonials}
      error={error}
      baseUrl={baseUrl}
    />
  );
}
