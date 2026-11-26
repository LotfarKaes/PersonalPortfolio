import { cn } from "@/lib/cn";

export function IconCheck({ className }: { className?: string }) {
  return (
    <svg
      className={cn("icon icon--check", className)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="m4 12.5 5 5L20 6.5" />
    </svg>
  );
}