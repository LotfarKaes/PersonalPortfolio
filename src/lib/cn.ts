/** Join class names and skip empty ones (helps combine Tailwind classes). */
export function cn(
  ...parts: Array<string | false | undefined | null>
): string {
  return parts.filter(Boolean).join(" ");
}