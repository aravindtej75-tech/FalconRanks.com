// Video testimonials data
// Replace placeholder entries with real YouTube/MP4 video data before going live.
// Field guide:
// videoUrl — YouTube URL (https://youtu.be/...) or direct MP4 URL
// youtubeId — Extract from YouTube URL for facade loading (e.g., "dQw4w9WgXcQ" from youtu.be/dQw4w9WgXcQ)
// thumbnail — Custom thumbnail path (e.g., /images/testimonials/client-name.jpg) or leave null for YouTube auto-thumb
// posterUrl — Displayed before video loads. Same as thumbnail if set.

export interface VideoTestimonialData {
 id: string;
 isPlaceholder: boolean;
 clientName: string;
 businessName: string;
 businessType: string;
 area: string;
 service: "Google Maps SEO" | "SEO" | "Web Development" | "Local SEO";
 quote: string;
 videoUrl: string | null;
 youtubeId: string | null;
 thumbnail: string | null;
}

export const videoTestimonials: VideoTestimonialData[] = [
 {
 id: "video-placeholder-1",
 isPlaceholder: true,
 clientName: "[PLACEHOLDER: Client Name — e.g. Dr. Sharma]",
 businessName: "[PLACEHOLDER: Business Name — e.g. Sharma Dental Clinic]",
 businessType: "Healthcare / Dental Clinic",
 area: "Dharampeth, Nagpur",
 service: "Google Maps SEO",
 quote: "[PLACEHOLDER: Short pull-quote from the video — e.g. 'We went from invisible to getting 20+ calls a day from Google Maps.']",
 videoUrl: null,
 youtubeId: null,
 thumbnail: null,
 },
 {
 id: "video-placeholder-2",
 isPlaceholder: true,
 clientName: "[PLACEHOLDER: Client Name — e.g. Mr. Raje]",
 businessName: "[PLACEHOLDER: Business Name — e.g. Raje Interiors Nagpur]",
 businessType: "Interior Design / Retail",
 area: "Sadar, Nagpur",
 service: "SEO",
 quote: "[PLACEHOLDER: Short pull-quote from the video — e.g. 'Our website now ranks page 1 for every key Nagpur search.']",
 videoUrl: null,
 youtubeId: null,
 thumbnail: null,
 },
 {
 id: "video-placeholder-3",
 isPlaceholder: true,
 clientName: "[PLACEHOLDER: Client Name — e.g. Ms. Deshmukh]",
 businessName: "[PLACEHOLDER: Business Name — e.g. Deshmukh Coaching Classes]",
 businessType: "Education / Coaching Institute",
 area: "Manish Nagar, Nagpur",
 service: "Web Development",
 quote: "[PLACEHOLDER: Short pull-quote from the video — e.g. 'Our new site loads in under 2 seconds and enquiries tripled.']",
 videoUrl: null,
 youtubeId: null,
 thumbnail: null,
 },
];
