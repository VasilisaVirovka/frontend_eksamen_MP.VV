import { Trash2 } from "lucide-react";

export default function CommentCard({
  comment,
  isOwner,
  onDelete,
  deleting,
}) {
  return (
    <article>
      {/* COMMENT HEADER */}
      <header className="flex items-center justify-between">
        <h3>{comment.name}</h3>

        {/* DELETE BUTTON */}
        {isOwner && (
          <button
            type="button"
            onClick={() => onDelete(comment.id)}
            disabled={deleting}
            aria-label="Delete comment"
            className="cursor-pointer hover:text-primary
                       disabled:opacity-50"
          >
            <Trash2 size={18} />
          </button>
        )}
      </header>

      {/* COMMENT DATE */}
      <time dateTime={comment.date}>
        {comment.date}
      </time>

      {/* COMMENT CONTENT */}
      <p>{comment.content}</p>
    </article>
  );
}