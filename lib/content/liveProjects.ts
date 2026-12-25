import type { SanityLiveProjectItem } from "@/lib/sanity/types";

/**
 * Committed copy of the live projects in Sanity (source: studio-app/scripts/upsert-live-projects.mjs).
 *
 * The Sanity documents have dotted IDs ("liveProject.easykt"), which are private: without
 * SANITY_API_READ_TOKEN the API returns nothing for them. These entries keep the public pages
 * up in that case. Sanity stays authoritative whenever it returns at least one live project.
 */
const fallbackLiveProjects: SanityLiveProjectItem[] = [
   {
      _id: "live-easykt",
      title: "EasyKT — Knowledge Transfer & Onboarding Platform",
      slug: "easykt-ai-knowledge-base",
      eyebrow: "Knowledge ops · SaaS",
      relationship: "SofGent's own product",
      description:
         "A live workspace for knowledge transfer, onboarding, and governed internal search that syncs source material and turns team know-how into usable training content.",
      overview:
         "EasyKT is a live product for teams that need operational knowledge to stay usable after the meeting ends and after the expert walks away. The current platform combines workspace sync for Google Drive and uploads, pipeline tracking, searchable knowledge, onboarding flows, skill matrices, and source-scoped training draft generation so teams can capture, find, and reuse what matters.",
      supportScope:
         "SofGent designs, builds, and maintains EasyKT, including its source sync, onboarding, and knowledge operations workflows.",
      websiteUrl: "https://easykt.com/",
      imageUrl: "/images/live-projects/easykt-ai-knowledge.svg",
      imageAlt: "EasyKT AI knowledge flow from scattered sources to search, training, and workflow action",
      technologies: ["Google Drive sync", "Knowledge search", "Onboarding flows", "Training drafts"],
      highlights: [
         { value: "Live", label: "easykt.com" },
         { value: "Synced", label: "Drive + uploads" },
         { value: "Role-based", label: "Onboarding workflows" },
      ],
      order: 1,
   },
   {
      _id: "live-heart-haven-care",
      title: "Heart & Haven Care — Healthcare Services Platform",
      slug: "heart-haven-healthcare-platform",
      eyebrow: "Healthcare · UK",
      relationship: "Delivered platform",
      description:
         "A production healthcare platform covering Domiciliary Care, Temporary Staffing, and Supported Living for a CQC-registered UK provider.",
      overview:
         "Heart & Haven Care uses a live healthcare services platform to present its Domiciliary Care, Temporary Staffing, and Supported Living services. The responsive site makes care information easier to understand and provides clear routes for prospective clients, families, and staffing candidates.",
      supportScope:
         "SofGent delivered the responsive Next.js platform with a focus on accessibility, performance, service clarity, and future content growth.",
      websiteUrl: "https://www.heartandhavenhealthcare.co.uk/",
      imageUrl: "/images/project/haven/home_card_staffing.jpg",
      imageAlt: "Heart & Haven Care healthcare team in branded uniforms",
      technologies: ["Next.js", "React", "Accessibility"],
      highlights: [
         { value: "3", label: "Service areas live" },
         { value: "Live", label: "Production website" },
      ],
      order: 2,
   },
   {
      _id: "live-solidarity-center",
      title: "Solidarity Center — Tannery Workers Website",
      slug: "solidarity-center-tannery-workers",
      eyebrow: "Non-profit · Labor rights",
      relationship: "Delivered website",
      description:
         "A live website for the American Center for International Labor Solidarity supporting tannery workers through clear, accessible information.",
      overview:
         "The Solidarity Center tannery-workers website was created to make labor-rights information clearer and easier to access. Its content structure prioritizes reach, readability, and practical access for the workers and communities the initiative supports.",
      supportScope:
         "SofGent delivered the website experience with an emphasis on accessible content, clarity, and dependable web delivery.",
      imageUrl: "/images/case-studies/solidarity-website.svg",
      imageAlt: "Illustration of an accessible tannery workers information website",
      technologies: ["Web platform", "Accessibility", "Content delivery"],
      highlights: [
         { value: "Live", label: "In production" },
         { value: "NGO", label: "Labor solidarity" },
      ],
      order: 3,
   },
];

export function getFallbackLiveProjects(): SanityLiveProjectItem[] {
   return fallbackLiveProjects;
}
