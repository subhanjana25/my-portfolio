/**
 * Contact block — edit values for your profiles and optional resume in `public/`.
 */
export type ContactLinks = {
  /** Short section title */
  heading: string;
  /** One-line invite */
  invitation: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  /** Public path e.g. `/resume.pdf` — omit or empty to hide the resume button */
  resumeHref?: string;
  resumeLabel?: string;
};

export const contactLinks: ContactLinks = {
  heading: "Let’s connect",
  invitation:
    "Reach out for collaborations, opportunities, or a quick hello — I typically reply within a few business days.",
  email: "hello@example.com",
  linkedinUrl: "https://www.linkedin.com/in/your-profile",
  githubUrl: "https://github.com/your-username",
  /** Drop `resumeHref` (or leave empty) to hide the resume button until `public/resume.pdf` exists */
  resumeHref: undefined,
  resumeLabel: "View resume",
};
