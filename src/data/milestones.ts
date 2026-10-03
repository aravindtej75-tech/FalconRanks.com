export interface Milestone {
 year: string;
 quarter?: string;
 title: string;
 description: string;
 isPlaceholder?: boolean;
}

export const milestones: Milestone[] = [
 {
 year: "2024",
 quarter: "Q1",
 title: "Falcon Ranks Founded in Nagpur",
 description: "Launched with a strict pledge: zero pan-India distractions, dedicating 100% of our resources solely to businesses operating in Nagpur, Maharashtra.",
 },
 {
 year: "2024",
 quarter: "Q3",
 title: "Neighborhood Citation Framework Developed",
 description: "Built proprietary local geo-grid citation workflows targeting micro-neighborhood search dynamics across Sitabuldi, Sadar, and Dharampeth.",
 },
 {
 year: "2025",
 quarter: "Q2",
 title: "Automated Review Funnel Launch",
 description: "Introduced high-converting WhatsApp review request flows to help local healthcare clinics and retail showrooms safely build authentic Google reviews.",
 },
 {
 year: "2025",
 quarter: "Q4",
 title: "High-Speed Web Development Integration",
 description: "Expanded core offerings to include ultra-fast static web engineering (Astro & modern stack) ensuring sub-1.5s load speeds for local search traffic.",
 },
 {
 year: "2026",
 quarter: "Current",
 title: "[PLACEHOLDER: Next Growth Milestone]",
 description: "[PLACEHOLDER: Future expansion plans, proprietary local rank tracking software, or specialized Nagpur industry playbooks.]",
 isPlaceholder: true,
 },
];
