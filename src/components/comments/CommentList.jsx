import CommentCard from "./CommentCard.jsx";

export default function CommentList({
  comments,
  isOwner,
  onDelete,
  deleting,
}) {
  return (
    <section>
      {comments.map((comment) => (
        <CommentCard
          key={comment.id}
          comment={comment}
          isOwner={isOwner(comment.id)}
          onDelete={onDelete}
          deleting={deleting}
        />
      ))}
    </section>
  );
}