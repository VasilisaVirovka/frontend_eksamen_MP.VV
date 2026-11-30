"use client";

import { useEventComments } from "../../hooks/comments/useEventComments.js";
import { useCommentOwnership } from "../../hooks/comments/useCommentOwnership.js";
import { useDeleteComment } from "../../hooks/comments/useDeleteComment.js";

import CommentList from "./CommentList.jsx";
import CommentForm from "./CommentForm.jsx";

export default function CommentSection({ eventId }) {
  // === EVENT COMMENTS ===
  const {
    comments,
    loading,
    error,
    addComment,
    removeCommentFromList,
  } = useEventComments(eventId);

  // === COMMENT OWNERSHIP ===
  const {
    saveOwnership,
    removeOwnership,
    isOwner,
  } = useCommentOwnership();

  // === DELETE COMMENT ===
  const {
    removeComment,
    deleting,
    error: deleteError,
  } = useDeleteComment();

  // === HANDLE CREATED COMMENT ===
  function handleCommentCreated(newComment) {
    // Tilføjer kommentaren til listen.
    addComment(newComment);

    // Gemmer ejerskabet i localStorage.
    saveOwnership(newComment.id);
  }

  // === HANDLE DELETE COMMENT ===
  async function handleDeleteComment(commentId) {
    // Kontrollerer ejerskab.
    if (!isOwner(commentId)) {
      return;
    }

    // Bekræfter sletningen.
    const confirmed = window.confirm(
      "Are you sure you want to delete this comment?"
    );

    if (!confirmed) {
      return;
    }

    // Sletter kommentaren gennem API'et.
    const success = await removeComment(commentId);

    if (success) {
      // Fjerner kommentaren fra listen.
      removeCommentFromList(commentId);

      // Fjerner ejerskabet fra localStorage.
      removeOwnership(commentId);
    }
  }

  // === LOADING ===
  if (loading) {
    return <p>Loading comments...</p>;
  }

  // === ERROR ===
  if (error) {
    return <p>{error}</p>;
  }

  return (
    <section className="text-white">
      <h2>Comments ({comments.length})</h2>

      {/* COMMENT LIST */}
      <CommentList
        comments={comments}
        isOwner={isOwner}
        onDelete={handleDeleteComment}
        deleting={deleting}
      />

      {/* DELETE ERROR */}
      {deleteError && (
        <p className="text-primary">
          {deleteError}
        </p>
      )}

      {/* COMMENT FORM */}
      <CommentForm
        eventId={eventId}
        onCommentCreated={handleCommentCreated}
      />
    </section>
  );
}