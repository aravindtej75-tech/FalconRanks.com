import { siteConfig } from "../config/site";

export interface FAQItem {
 question: string;
 answer: string;
}

export interface BreadcrumbItem {
 name: string;
 url: string;
}

/**
 * Single source of truth for service coverage. Falcon Ranks is based in Nagpur
 * but serves clients in any city, state or country, so every schema that
 * declares reach must use this exact value.
 */
export function getAreaServed() {
 return [
 { "@type": "City", name: "Nagpur" },
 { "@type": "Country", name: "India" },
 "Worldwide",
 ];
}

export function getLocalBusinessSchema() {
 return {
 "@context": "https://schema.org",
 "@type": "ProfessionalService",
 "@id": `${siteConfig.url}/#organization`,
 name: siteConfig.name,
 url: siteConfig.url,
 logo: `${siteConfig.url}/favicon.svg`,
 image: `${siteConfig.url}/og-default.jpg`,
 description: siteConfig.description,
 telephone: siteConfig.phone,
 email: siteConfig.email,
 priceRange: "$$",
 address: {
 "@type": "PostalAddress",
 streetAddress: siteConfig.address.street,
 addressLocality: siteConfig.address.city,
 addressRegion: siteConfig.address.state,
 postalCode: siteConfig.address.postalCode,
 addressCountry: "IN",
 },
 geo: {
 "@type": "GeoCoordinates",
 latitude: "21.1458",
 longitude: "79.0882",
 },
areaServed: getAreaServed(),
    openingHoursSpecification: [
 {
 "@type": "OpeningHoursSpecification",
 dayOfWeek: [
 "Monday",
 "Tuesday",
 "Wednesday",
 "Thursday",
 "Friday",
 "Saturday",
 ],
 opens: "09:30",
 closes: "19:00",
 },
 ],
 sameAs: [
 siteConfig.socials.instagram,
 siteConfig.socials.linkedin,
 siteConfig.socials.facebook,
 ],
 };
}

export function getFAQPageSchema(faqs: FAQItem[]) {
 if (!faqs || faqs.length === 0) return null;
 return {
 "@context": "https://schema.org",
 "@type": "FAQPage",
 mainEntity: faqs.map((faq) => ({
 "@type": "Question",
 name: faq.question,
 acceptedAnswer: {
 "@type": "Answer",
 text: faq.answer,
 },
 })),
 };
}

export function getBreadcrumbListSchema(items: BreadcrumbItem[]) {
 return {
 "@context": "https://schema.org",
 "@type": "BreadcrumbList",
 itemListElement: items.map((item, index) => ({
 "@type": "ListItem",
 position: index + 1,
 name: item.name,
 item: item.url.startsWith("http") ? item.url : `${siteConfig.url}${item.url}`,
 })),
 };
}

export function getBlogPostingSchema(post: {
 title: string;
 description: string;
 url: string;
 pubDate: Date;
 author?: string;
 image?: string;
}) {
 return {
 "@context": "https://schema.org",
 "@type": "BlogPosting",
 headline: post.title,
 description: post.description,
 url: post.url,
 datePublished: post.pubDate.toISOString(),
 author: {
 "@type": "Organization",
 name: post.author || siteConfig.name,
 url: siteConfig.url,
 },
 publisher: {
 "@type": "Organization",
 name: siteConfig.name,
 logo: {
 "@type": "ImageObject",
 url: `${siteConfig.url}/favicon.svg`,
 },
 },
 image: post.image || `${siteConfig.url}/og-default.jpg`,
 mainEntityOfPage: {
 "@type": "WebPage",
 "@id": post.url,
 },
 };
}

export function getServiceSchema(service: {
 name: string;
 description: string;
 url: string;
 serviceType: string;
}) {
 return {
 "@context": "https://schema.org",
 "@type": "Service",
 name: service.name,
 description: service.description,
 url: service.url.startsWith("http") ? service.url : `${siteConfig.url}${service.url}`,
 serviceType: service.serviceType,
 provider: {
 "@type": "ProfessionalService",
 name: siteConfig.name,
 url: siteConfig.url,
 telephone: siteConfig.phone,
 address: {
 "@type": "PostalAddress",
 streetAddress: siteConfig.address.street,
 addressLocality: siteConfig.address.city,
 addressRegion: siteConfig.address.state,
 postalCode: siteConfig.address.postalCode,
 addressCountry: "IN",
 },
 },
areaServed: getAreaServed(),
  };
}

export function getContactPageSchema() {
 return {
 "@context": "https://schema.org",
 "@type": "ContactPage",
 name: `Contact ${siteConfig.name} - Nagpur, Serving India & Worldwide`,
 description: `Contact Falcon Ranks, based in Nagpur, for Google Maps SEO and high-performance Web Development. We work with businesses across India and worldwide.`,
 url: `${siteConfig.url}/contact`,
 mainEntity: getLocalBusinessSchema(),
 };
}

export function getAboutPageSchema() {
 return {
 "@context": "https://schema.org",
 "@type": "AboutPage",
 name: `About ${siteConfig.name} - Nagpur SEO Agency`,
 description: `Learn about Falcon Ranks, an agency founded exclusively to help Nagpur businesses rank #1 on Google Search and Maps.`,
 url: `${siteConfig.url}/about`,
 mainEntity: getLocalBusinessSchema(),
 };
}
