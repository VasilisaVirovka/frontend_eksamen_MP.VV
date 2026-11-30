import { useState } from "react";
import { deleteComment } from "../../lib/commentApi.js";

export function useDeleteComment() {
  // === STATES ===
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState(null);

  // === DELETE COMMENT ===
  async function removeComment(commentId) {
    setDeleting(true);
    setError(null);

    try {
      // Sletter kommentaren gennem API'et.
      await deleteComment(commentId);

      return true;
    } catch (error) {
      // Gemmer eventuelle fejl.
      setError(error.message);

      return false;
    } finally {
      // Afslutter loading uanset resultatet.
      setDeleting(false);
    }
  }

  // === RETURN ===
  return {
    removeComment,
    deleting,
    error,
  };
}