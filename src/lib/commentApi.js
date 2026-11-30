export const baseUrl =
  "https://backend-eksamen-mp-vv.onrender.com";

// === GET COMMENTS ===
export async function getEventComments(eventId) {
  const response = await fetch(
    `${baseUrl}/comments?eventId=${eventId}`
  );

  if (!response.ok) {
    throw new Error("Could not fetch comments");
  }

  const comments = await response.json();

  return comments;
}

// === CREATE COMMENT ===
export async function createComment(commentData) {
  const response = await fetch(`${baseUrl}/comments`, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify(commentData),
  });

  if (!response.ok) {
    throw new Error("Could not create comment");
  }

  const newComment = await response.json();

  return newComment;
}

// === DELETE COMMENT ===
export async function deleteComment(commentId) {
  const response = await fetch(
    `${baseUrl}/comments/${commentId}`,
    {
      method: "DELETE",
    }
  );

  if (!response.ok) {
    throw new Error("Could not delete comment");
  }

  return true;
}