import { cn } from "./cn";

export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect
        x="7"
        y="2.5"
        width="18"
        height="27"
        rx="5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <rect x="12" y="6" width="8" height="2.4" rx="1.2" fill="currentColor" />
      <rect x="11" y="13" width="10" height="9" rx="2" fill="var(--color-coral)" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <a href="#topo" className={cn("inline-flex items-center gap-2 text-fg no-underline", className)}>
      <Mark className="size-8" />
      <span className="display text-xl">incell</span>
    </a>
  );
}
