import { Trash2 } from "lucide-react";

// === COMMENT CARD ===

export default function CommentCard({
  comment,
  isOwner,
  onDelete,
  deleting,
}) {
  return (
    <article className="flex flex-col gap-4">

      {/* === COMMENT HEADER === */}

      <header className="flex items-center justify-between gap-4">

        {/* === NAME AND DATE === */}

        <div className="flex flex-wrap items-baseline gap-1">
          <h3 className="font-medium text-white">
            {comment.name}
          </h3>

          <span className="text-white">-</span>

          <time
            dateTime={comment.date}
            className="text-xs font-medium text-primary"
          >
            Posted {comment.date}
          </time>
        </div>

        {/* === DELETE COMMENT === */}

        {isOwner && (
          <button
            type="button"
            onClick={() => onDelete(comment.id)}
            disabled={deleting}
            aria-label="Delete comment"
            className="
              cursor-pointer
              text-white/60
              transition-colors duration-200
              hover:text-primary
              disabled:opacity-50
            "
          >
            <Trash2 size={18} />
          </button>
        )}

      </header>

      {/* === COMMENT CONTENT === */}

      <p
        className="
          text-sm text-white/70
          leading-relaxed
          whitespace-pre-wrap
          wrap-break-word
        "
      >
        {comment.content}
      </p>

    </article>
  );
}