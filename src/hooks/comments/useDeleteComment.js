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

      await deleteComment(commentId);

      return true;
    } catch (error) {
     
      setError(error.message);

      return false;
    } finally {
      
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