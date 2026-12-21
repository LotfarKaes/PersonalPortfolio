/**
 * Site-wide constants — update links, CV files, and booking URL here.
 */
/** Replace with your live booking URL (e.g. Calendly). Until then, mailto is used. */
export const BOOKING_LINK = "BOOKING_LINK";

export const site = {
  brand: "Lotfar Kaes",
  fullName: "Lotfar Kaes",
  email: "lotfar.kaes@gmail.com",
  location: "Hyllie, Malmö",
  linkedIn: "https://www.linkedin.com/in/lotfar-kaes/",
  appKlarUrl: "https://appklar.se",
  githubUrl: "https://github.com/LotfarKaes",
  githubContributionsImage: "/assets/github-contributions.png",
  /** Add `public/assets/Lotfar_Kaes_CV_English.pdf` and keep this path in sync. */
  cvPdfEn: "/assets/Lotfar_Kaes_CV_English.pdf",
  cvPdfSv: "/assets/Lotfar_Kaes_CV.pdf",
  cvDownloadNameEn: "Lotfar_Kaes_CV_English.pdf",
  cvDownloadNameSv: "Lotfar_Kaes_CV_Svenska.pdf",
  profilePhoto: "/assets/profile.jpg",
  canonicalUrl: "https://kaes-lotfar.vercel.app/",
  bookingLink: BOOKING_LINK,
} as const;