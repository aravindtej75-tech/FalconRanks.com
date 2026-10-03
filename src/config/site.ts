export interface SiteConfig {
 name: string;
 domain: string;
 url: string;
 tagline: string;
 description: string;
 shortPositioning: string;
 serviceArea: string[];
 alsoServing: string[];
 exclusivityNotice: string;
 email: string;
 phone: string;
 phoneDisplay: string;
 whatsappMessage: string;
 whatsappUrl: string;
 socials: {
 instagram: string;
 linkedin: string;
 facebook: string;
 };
 address: {
 street: string;
 city: string;
 state: string;
 postalCode: string;
 country: string;
 fullAddress: string;
 };
 businessHours: string;
 nagpurAreas: string[];
 services: {
 title: string;
 shortDesc: string;
 href: string;
 }[];
}

export const siteConfig: SiteConfig = {
 name: "Falcon Ranks",
 domain: "falconranks.com",
 url: "https://falconranks.com",
 tagline: "Nagpur-based. Serving businesses across India and worldwide.",
 shortPositioning: "Based in Nagpur. Working with businesses everywhere.",
 serviceArea: ["Nagpur", "India", "Worldwide"],
 alsoServing: ["Mumbai", "Pune", "Hyderabad", "Delhi", "Bengaluru"],
 description:
 "Falcon Ranks is a Nagpur-based SEO, Google Maps SEO, and Web Development agency serving businesses across India and worldwide. We help local businesses rank #1 on Google Search and Google Maps.",
 exclusivityNotice: "Based in Nagpur. Serving businesses across India and worldwide.",
 email: "spidy@falconranks.com",
 phone: "+919225304054",
 phoneDisplay: "+91 9225304054",
 whatsappMessage: "Hi Falcon Ranks, I want to know about your SEO services in Nagpur.",
 get whatsappUrl() {
 return `https://wa.me/919225304054?text=${encodeURIComponent(this.whatsappMessage)}`;
 },
 socials: {
 instagram: "https://www.instagram.com/thegmbspider/",
 linkedin: "https://www.linkedin.com/in/charan-tej-3017413b5/",
 facebook: "https://www.facebook.com/profile.php?id=61594139554336",
 },
 address: {
 street: "[PLACEHOLDER: Office Location, Near Variety Square]",
 city: "Nagpur",
 state: "Maharashtra",
 postalCode: "440001",
 country: "India",
 fullAddress: "Nagpur, Maharashtra, India [PLACEHOLDER: Full Physical Office Address]",
 },
 businessHours: "Mon - Sat: 9:30 AM - 7:00 PM IST [PLACEHOLDER]",
 nagpurAreas: [
 "Dharampeth",
 "Sitabuldi",
 "Sadar",
 "Manish Nagar",
 "Wardha Road",
 "Civil Lines",
 "Itwari",
 "Mahal",
 "Bajaj Nagar",
 "Hingna",
 ],
 services: [
 {
 title: "Local SEO & Google Maps SEO",
 shortDesc: "Dominate Google 3-Pack and Maps search rankings for local Nagpur customer intent.",
 href: "/services/google-maps-seo",
 },
 {
 title: "Organic SEO",
 shortDesc: "Targeted keyword rankings, technical audits, and topical authority for Nagpur enterprises.",
 href: "/services/seo",
 },
 {
 title: "High-Performance Web Development",
 shortDesc: "Modern, blazing-fast, mobile-first websites designed to turn Nagpur searchers into paying clients.",
 href: "/services/web-development",
 },
 ],
};
