export type PortfolioMode = "professional" | "explore" | null;

export type ModeContentContext = {
  mode: PortfolioMode;
  isProfessional: boolean;
  isExplore: boolean;
};
