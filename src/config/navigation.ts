import { siteConfig } from "./site";

export interface NavItem {
 title: string;
 href: string;
 badge?: string;
 description?: string;
 children?: {
 title: string;
 href: string;
 description: string;
 }[];
}

export const headerNav: NavItem[] = [
 {
 title: "Home",
 href: "/",
 },
 {
 title: "Services",
 href: "/services",
 children: [
 {
 title: "Google Maps / Local SEO",
 href: "/services/google-maps-seo",
 description: "Rank #1 on Google Map Pack in Nagpur and turn local searchers into calls.",
 },
 {
 title: "SEO Services",
 href: "/services/seo",
 description: "Comprehensive on-page, off-page & technical SEO tailored for Nagpur businesses.",
 },
 {
 title: "Web Development",
 href: "/services/web-development",
 description: "Ultra-fast, mobile-first websites designed for Nagpur conversion.",
 },
 ],
 },
 {
 title: "About",
 href: "/about",
 },
 {
 title: "Testimonials",
 href: "/testimonials",
 },
 {
 title: "Blog",
 href: "/blog",
 },
 {
 title: "Contact",
 href: "/contact",
 },
];

export const footerQuickLinks = [
 { title: "Home", href: "/" },
 { title: "About Us", href: "/about" },
 { title: "Services", href: "/services" },
 { title: "Testimonials", href: "/testimonials" },
 { title: "Blog & Insights", href: "/blog" },
 { title: "Contact Us", href: "/contact" },
];

export const footerLegalLinks = [
 { title: "Privacy Policy", href: "/privacy-policy" },
 { title: "Terms & Conditions", href: "/terms" },
 { title: "Sitemap", href: "/sitemap-index.xml" },
];
