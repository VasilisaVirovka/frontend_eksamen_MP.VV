import { useState, useEffect } from "react";
import { getEventComments } from "../../lib/commentApi.js";

export function useEventComments(eventId) {
  // === STATES ===
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // === FETCH COMMENTS ===
  useEffect(() => {
    let ignore = false;

    async function loadComments() {
      setLoading(true);
      setComments([]);
      setError(null);

      try {
        const data = await getEventComments(eventId);

        if (!ignore) {
          setComments(data);
        }
      } catch (error) {
        if (!ignore) {
          setError(error.message);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadComments();

    return () => {
      ignore = true;
    };
  }, [eventId]);

  // === ADD COMMENT ===
  function addComment(newComment) {
    setComments((prevComments) => [
      ...prevComments,
      newComment,
    ]);
  }

  // === REMOVE COMMENT ===
  function removeCommentFromList(commentId) {
    setComments((prevComments) =>
      prevComments.filter(
        (comment) => comment.id !== commentId
      )
    );
  }

  // === RETURN ===
  return {
    comments,
    loading,
    error,
    addComment,
    removeCommentFromList,
  };
}