import { TOOL_ICONS } from "@/lib/tool-icons";

/**
 * Renders a tool/provider's real brand mark, sized and colored to sit
 * quietly inside the existing text treatment (`fill: currentColor`, not the
 * brand's own hex) rather than as a raw, colorful logo grid. Returns null
 * for any label without a genuine match — a graceful no-op, not a blocker.
 */
export function ToolIcon({ label, className = "h-4 w-4" }: { label: string; className?: string }) {
  const icon = TOOL_ICONS[label];
  if (!icon) return null;

  return (
    <svg
      viewBox="0 0 24 24"
      className={`shrink-0 fill-current ${className}`}
      aria-hidden="true"
    >
      <path d={icon.path} />
    </svg>
  );
}
