import { cn } from "@/lib/cn";

export function IconGradCap({ className }: { className?: string }) {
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
      <path d="m2 10 10-5 10 5-10 5-10-5Z" />
      <path d="M6 12.5V17c0 1.66 2.69 3 6 3s6-1.34 6-3v-4.5" />
    </svg>
  );
}