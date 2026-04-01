/** Single source of truth for navbar targets — ids must match section `id` attributes on the page. */
export const NAV_ITEMS = [
  { id: "about", label: "About Me" },
  { id: "experience", label: "Experience" },
  { id: "templates", label: "Templates / Work Samples" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "exploring", label: "Currently Exploring" },
  { id: "contact", label: "Contact" },
] as const;

export type NavSectionId = (typeof NAV_ITEMS)[number]["id"];
