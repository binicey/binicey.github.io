import type { SocialLink } from "../types";
export const SOCIALS: SocialLink[] = [
    { name: "Mail", href: "mailto:binicey@outlook.com", linkTitle: "Email Qinghongbing Xie", isActive: true },
    { name: "Google Scholar", href: "https://scholar.google.com/citations?user=9opMylYAAAAJ", linkTitle: "Publications on Google Scholar", isActive: true },
    { name: "Github", href: "https://github.com/binicey", linkTitle: "Qinghongbing Xie on GitHub", isActive: true },
];
export const SOCIAL_ICONS: Record<string, string> = {
    Github: "Github", Mail: "Mail", "Google Scholar": "GoogleScholar", RSS: "RSS",
};
