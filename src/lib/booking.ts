import { site } from "@/config/site";

/**
 * Calendly (or similar) URL — replace `BOOKING_LINK` in `config/site.ts`.
 * While still the placeholder, visitors are sent to a booking mailto instead.
 */
export function getBookingHref(): string {
  if (site.bookingLink === "BOOKING_LINK") {
    const subject = encodeURIComponent("Book a call — portfolio");
    return `mailto:${site.email}?subject=${subject}`;
  }
  return site.bookingLink;
}