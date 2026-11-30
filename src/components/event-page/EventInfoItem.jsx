// === REUSABLE EVENT INFORMATION ITEM ===

export default function EventInfoItem({
  label,
  children,
  variant = "default",
}) {
  // Horizontal layout for the booking card
  const isInline = variant === "inline";

  return (
    <div
      className={
        isInline
          ? "flex items-center justify-between gap-4"
          : ""
      }
    >
      <dt
        className={
          isInline
            ? "text-xs uppercase tracking-wide text-gray-400"
            : "mb-2 text-xs uppercase tracking-widest text-gray-400"
        }
      >
        {label}
      </dt>

      <dd
        className={
          isInline
            ? "text-right font-medium"
            : "text-base font-medium md:text-lg"
        }
      >
        {children}
      </dd>
    </div>
  );
}