// === API BASE URL ===

export const baseUrl =
  "https://backend-eksamen-mp-vv.onrender.com";

// === FETCH SINGLE EVENT ===

export async function getEventById(id) {
  const response = await fetch(`${baseUrl}/events/${id}`, {
    cache: "no-store",
  });

  // Handle unsuccessful API requests
  if (!response.ok) {
    throw new Error("Kunne ikke hente eventet");
  }

  return response.json();
}