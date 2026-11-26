/**
 * Add new rows here — titles stay in English (official credential names).
 * Link must be the public verification URL.
 */
export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  verifyUrl: string;
  /** Optional badge text, e.g. year earned */
  earned?: string;
  tags?: readonly string[];
};

export const certificates: Certificate[] = [
  {
    id: "fcc-csharp",
    title: "Foundational C# with Microsoft Developer Certificate",
    issuer: "freeCodeCamp · Microsoft",
    verifyUrl:
      "https://www.freecodecamp.org/certification/lotkae/foundational-c-sharp-with-microsoft",
    tags: ["C#", "freeCodeCamp", "Microsoft"],
  },
];