/**
 * ActLabel — the small "ACT 04 — THE MAP" overture printed above each
 * major scene. Switzer 600 uppercase wide-tracked with a leading rule.
 *
 * Pure presentational primitive: forwards an optional `color` for sections
 * over dark backgrounds, otherwise inherits from the surrounding context.
 *
 * Usage:
 *   <ActLabel number="04" title="The Map" color="rgba(255,255,255,0.6)" />
 */
export function ActLabel({
  number,
  title,
  color,
  className,
}: {
  number: string;
  title: string;
  color?: string;
  className?: string;
}) {
  return (
    <span
      className={`act-label ${className ?? ""}`}
      style={color ? { color } : undefined}
      aria-hidden
    >
      <span>Act {number}</span>
      <span aria-hidden style={{ opacity: 0.5 }}>·</span>
      <span>{title}</span>
    </span>
  );
}
