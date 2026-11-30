"use client";

import { useState } from "react";

import { useEventComments } from "../../hooks/comments/useEventComments.js";
import { useCommentOwnership } from "../../hooks/comments/useCommentOwnership.js";
import { useDeleteComment } from "../../hooks/comments/useDeleteComment.js";

import CommentList from "./CommentList.jsx";
import CommentForm from "./CommentForm.jsx";

// === COMMENT SECTION ===

export default function CommentSection({ eventId }) {

  // === NEW COMMENT ANIMATION ===

  const [newCommentId, setNewCommentId] = useState(null);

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

    // Register the new comment for animation.
    setNewCommentId(newComment.id);

    addComment(newComment);
    saveOwnership(newComment.id);
  }

  // === HANDLE DELETE COMMENT ===

  async function handleDeleteComment(commentId) {
    if (!isOwner(commentId)) {
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to delete this comment?"
    );

    if (!confirmed) {
      return;
    }

    const success = await removeComment(commentId);

    if (success) {
      removeCommentFromList(commentId);
      removeOwnership(commentId);
    }
  }

  // === LOADING STATE ===

  if (loading) {
    return (
      <p className="py-6 text-white/50">
        Loading comments...
      </p>
    );
  }

  // === ERROR STATE ===

  if (error) {
    return (
      <p role="alert" className="py-6 text-primary">
        {error}
      </p>
    );
  }

  // === RETURN COMMENT SECTION ===

  return (
    <section
      className="
        flex w-full flex-col
        gap-6 md:gap-8
        py-8 md:py-12
        text-white
      "
    >

      {/* === SECTION HEADER === */}

      <header className="flex flex-col gap-3">
        <h2 className="text-2xl font-bold uppercase">
          Comments ({comments.length})
        </h2>

        <span
          aria-hidden="true"
          className="block h-0.5 w-16 bg-primary"
        />
      </header>

      {/* === COMMENT LIST === */}

      <CommentList
        comments={comments}
        newCommentId={newCommentId}
        isOwner={isOwner}
        onDelete={handleDeleteComment}
        deleting={deleting}
      />

      {/* === DELETE ERROR === */}

      {deleteError && (
        <p role="alert" className="text-primary">
          {deleteError}
        </p>
      )}

      {/* === COMMENT FORM === */}

      <div className="border-t border-white/10 pt-8">
        <CommentForm
          eventId={eventId}
          onCommentCreated={handleCommentCreated}
        />
      </div>

    </section>
  );
}