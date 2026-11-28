export type LinkIdentifier = "portfolio" | "github" | "linkedin";

export interface ProfileLinkItem {
  id: LinkIdentifier;
  title: string;
  subtitle: string;
  url: string;
  section: "featured" | "network";
}

export const PROFILE_DATA = {
  handle: "ApenasGabs",
  fullName: "Gabriel Rodrigues",
  bio: "Engenheiro de Software Full Stack • React, TypeScript, Node.js, Java & Python.",
  avatarUrl: "/avatar.png",
  canonicalUrl: "https://links.apenasgabs.dev",
} as const;

export const OFFICIAL_LINKS: readonly ProfileLinkItem[] = [
  {
    id: "portfolio",
    title: "Portfólio Oficial — apenasgabs.dev",
    subtitle: "apenasgabs.dev",
    url: "https://apenasgabs.dev",
    section: "featured",
  },
  {
    id: "github",
    title: "GitHub — @ApenasGabs",
    subtitle: "github.com/ApenasGabs",
    url: "https://github.com/ApenasGabs",
    section: "network",
  },
  {
    id: "linkedin",
    title: "LinkedIn — Gabriel Rodrigues",
    subtitle: "linkedin.com/in/apenasgabs",
    url: "https://linkedin.com/in/apenasgabs",
    section: "network",
  },
] as const;
