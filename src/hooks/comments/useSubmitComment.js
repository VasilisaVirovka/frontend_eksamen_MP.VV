import { useState } from "react";
import { createComment } from "../../lib/commentApi.js";

export function useSubmitComment(eventId) {
  // === STATES ===
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  // === SUBMIT COMMENT ===
  async function submitComment(data) {

    setSubmitting(true);
    setError(null);

    try {

      const commentData = {
        eventId: eventId,
        name: data.name,
        content: data.content,
        date: new Date().toISOString(),
      };


      const newComment = await createComment(commentData);

  
      return newComment;

    } catch (error) {

      setError(error.message);

      return null;

    } finally {
 
      setSubmitting(false);
    }
  }

 
  return { submitComment, submitting, error };
}