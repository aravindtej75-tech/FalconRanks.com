export interface TeamMember {
 name: string;
 role: string;
 bio: string;
 imagePlaceholderText: string;
 linkedin?: string;
}

export const teamMembers: TeamMember[] = [
 {
 name: "Charan Tej",
 role: "Founder & Lead Local SEO Strategist",
 bio: "Passionate about Google Maps algorithms and helping Nagpur business owners claim market dominance across their local neighborhood.",
 imagePlaceholderText: "[PLACEHOLDER: Charan Tej Founder Photo]",
 linkedin: "https://www.linkedin.com/in/charan-tej-3017413b5/",
 },
 {
 name: "[PLACEHOLDER: Technical SEO Lead]",
 role: "Senior Technical & Local Citation Specialist",
 bio: "Focused on NAP cleanup, Indian directory authority, structured JSON-LD schema, and crawl error diagnostics.",
 imagePlaceholderText: "[PLACEHOLDER: Technical Lead Photo]",
 },
 {
 name: "[PLACEHOLDER: Frontend Engineer]",
 role: "Web Performance & Core Web Vitals Specialist",
 bio: "Specializing in ultra-fast, mobile-first static architecture (Astro, clean CSS) that converts local mobile searchers.",
 imagePlaceholderText: "[PLACEHOLDER: Developer Photo]",
 },
];
