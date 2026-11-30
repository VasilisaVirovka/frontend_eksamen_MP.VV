"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { commentSchema } from "../../lib/validations/commentSchema.js";
import { useSubmitComment } from "../../hooks/comments/useSubmitComment.js";

// === COMMENT FORM ===

export default function CommentForm({ eventId, onCommentCreated }) {

  // === SUBMIT COMMENT HOOK ===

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

    // Only send name and content to the API.
    // Email is validated but not submitted.

    const commentData = {
      name: data.name,
      content: data.content,
    };

    const newComment = await submitComment(commentData);

    if (newComment) {
      onCommentCreated?.(newComment);
      reset();
    }
  }

  // === SHARED FIELD STYLING ===

  const fieldStyle = `
    w-full
    border border-white/40
    bg-transparent
    px-4 py-4
    text-sm text-white
    placeholder:text-white/70
    outline-none
    transition-colors duration-200
    focus:border-primary
  `;

  // === RETURN COMMENT FORM ===

  return (
    <section className="w-full text-white">

      {/* === FORM TITLE === */}

      <h2 className="mb-8 text-2xl font-bold uppercase">
        Leave a comment
      </h2>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-4"
        noValidate
      >

        {/* === NAME AND EMAIL ROW === */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {/* === NAME FIELD === */}

          <div className="flex flex-col gap-2">

            <label
              htmlFor="comment-name"
              className="sr-only"
            >
              Name
            </label>

            <input
              id="comment-name"
              type="text"
              placeholder="Your Name"
              autoComplete="name"
              maxLength={50}
              aria-invalid={!!errors.name}
              {...register("name")}
              className={fieldStyle}
            />

            {errors.name && (
              <p role="alert" className="text-sm text-primary">
                {errors.name.message}
              </p>
            )}

          </div>

          {/* === EMAIL FIELD === */}

          <div className="flex flex-col gap-2">

            <label
              htmlFor="comment-email"
              className="sr-only"
            >
              Email
            </label>

            <input
              id="comment-email"
              type="email"
              placeholder="Your Email"
              autoComplete="email"
              maxLength={254}
              aria-invalid={!!errors.email}
              {...register("email")}
              className={fieldStyle}
            />

            {errors.email && (
              <p role="alert" className="text-sm text-primary">
                {errors.email.message}
              </p>
            )}

          </div>

        </div>

        {/* === COMMENT FIELD === */}

        <div className="flex flex-col gap-2">

          <label
            htmlFor="comment-content"
            className="sr-only"
          >
            Comment
          </label>

          <textarea
            id="comment-content"
            placeholder="Your Comment"
            rows={8}
            maxLength={500}
            aria-invalid={!!errors.content}
            {...register("content")}
            className={`${fieldStyle} min-h-48 resize-y`}
          />

          {errors.content && (
            <p role="alert" className="text-sm text-primary">
              {errors.content.message}
            </p>
          )}

        </div>

        {/* === SUBMIT ERROR === */}

        {error && (
          <p role="alert" className="text-sm text-primary">
            {error}
          </p>
        )}

        {/* === SUBMIT BUTTON === */}

        <button
          type="submit"
          disabled={submitting}
          className="
            min-w-32
            self-end
            border-y border-white
            bg-transparent
            px-6 py-3
            text-sm font-medium uppercase
            text-white
            cursor-pointer
            transition-colors duration-200
            hover:text-primary
            disabled:cursor-not-allowed
            disabled:opacity-50
          "
        >
          {submitting ? "Submitting..." : "Submit"}
        </button>

      </form>
    </section>
  );
}