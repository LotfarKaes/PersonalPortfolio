import { cn } from "@/lib/cn";

export function IconAward({ className }: { className?: string }) {
  return (
    <svg
      className={cn("icon", className)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="12" cy="9" r="5.5" />
      <path d="m8.7 13.5-1.2 7 4.5-2.7 4.5 2.7-1.2-7" />
    </svg>
  );
}