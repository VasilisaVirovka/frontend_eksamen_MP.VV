"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { commentSchema } from "../../lib/validations/commentSchema.js";
import { useSubmitComment } from "../../hooks/comments/useSubmitComment.js";

export default function CommentForm({ eventId, onCommentCreated }) {
  // === CUSTOM HOOK ===
  const { submitComment, submitting, error } =
    useSubmitComment(eventId);

  // === FORM VALIDATION ===
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(commentSchema),
  });

  // === HANDLE SUBMIT ===
  async function onSubmit(data) {
    const newComment = await submitComment(data);

    if (newComment) {

      onCommentCreated?.(newComment);


      reset();
    }
  }

  return (
    <section className="text-white">
      <h2 className="text-2xl uppercase">
        Leave a comment
      </h2>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-4"
        noValidate
      >
        {/* NAME */}
        <label htmlFor="comment-name">Name</label>

        <input
          id="comment-name"
          type="text"
          placeholder="Your name"
          maxLength={50}
          {...register("name")}
          className="border border-white/30 bg-transparent p-3"
        />

        {errors.name && (
          <p className="text-primary">
            {errors.name.message}
          </p>
        )}

        {/* COMMENT */}
        <label htmlFor="comment-content">Comment</label>

        <textarea
          id="comment-content"
          placeholder="Write your comment"
          rows={5}
          maxLength={500}
          {...register("content")}
          className="border border-white/30 bg-transparent p-3"
        />

        {errors.content && (
          <p className="text-primary">
            {errors.content.message}
          </p>
        )}

        {/* API ERROR */}
        {error && (
          <p className="text-primary">{error}</p>
        )}

        {/* SUBMIT BUTTON */}
        <button
          type="submit"
          disabled={submitting}
          className="border border-primary p-3 uppercase
                     hover:bg-primary transition-colors
                     disabled:opacity-50 cursor-pointer"
        >
          {submitting ? "Submitting..." : "Post comment"}
        </button>
      </form>
    </section>
  );
}