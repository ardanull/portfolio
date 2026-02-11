export const navigation = [
  { label: "Studio", href: "/#hero", id: "hero" },
  { label: "Work", href: "/#work", id: "work" },
  { label: "Services", href: "/#services", id: "services" },
  { label: "Process", href: "/#process", id: "process" },
  { label: "Testimonials", href: "/#testimonials", id: "testimonials" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

export const services = [
  {
    title: "Web Design",
    description: "Editorial layouts, premium UI systems, and brand-forward experiences.",
    accent: "#7de3d6",
    points: ["Art direction", "Design systems", "Responsive UX"],
    deliverable: "UI kit + handoff",
    highlight: "Signature systems",
  },
  {
    title: "Product Design",
    description: "End-to-end product strategy with elegant interaction detail.",
    accent: "#a7baff",
    points: ["Product strategy", "Prototype flows", "Interaction polish"],
    deliverable: "Prototype + roadmap",
    highlight: "Product clarity",
  },
  {
    title: "Full-stack Development",
    description: "Performance-first builds with modern Next.js architecture.",
    accent: "#f2c98a",
    points: ["Next.js builds", "API integration", "Performance tuning"],
    deliverable: "Production build",
    highlight: "Speed + stability",
  },
  {
    title: "Motion",
    description: "Cinematic micro-interactions and scroll choreography.",
    accent: "#9ddcff",
    points: ["Scroll narrative", "Micro-interactions", "Easing system"],
    deliverable: "Motion library",
    highlight: "Cinematic touch",
  },
  {
    title: "Brand Systems",
    description: "Visual identity frameworks built for digital ecosystems.",
    accent: "#d6dcff",
    points: ["Identity system", "Typography scale", "Component logic"],
    deliverable: "Brand kit",
    highlight: "Identity depth",
  },
];

export const process = [
  {
    title: "Discovery",
    detail: "Vision alignment, product goals, and a shared aesthetic north star.",
  },
  {
    title: "Design Systems",
    detail: "Grid, typography, and component logic tuned for premium clarity.",
  },
  {
    title: "Build",
    detail: "Next.js architecture, motion design, and scalable componentry.",
  },
  {
    title: "Launch",
    detail: "QA, performance tuning, and thoughtful post-launch iteration.",
  },
];

const createAvatar = (label: string, tone: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${tone}" stop-opacity="0.9"/>
          <stop offset="100%" stop-color="#0b0b12" stop-opacity="1"/>
        </linearGradient>
      </defs>
      <rect width="160" height="160" rx="48" fill="url(#g)"/>
      <circle cx="80" cy="68" r="28" fill="rgba(255,255,255,0.5)"/>
      <rect x="36" y="98" width="88" height="40" rx="20" fill="rgba(255,255,255,0.35)"/>
      <text x="18" y="148" fill="rgba(255,255,255,0.55)" font-family="Arial" font-size="16">${label}</text>
    </svg>`,
  )}`;

export const testimonials = [
  {
    name: "Ayla Demir",
    role: "Founder, Lumen Gallery",
    quote:
      "Arda Yaşdiken translated our physical exhibition energy into a digital stage that feels inevitable.",
    avatar: createAvatar("AD", "#7de3d6"),
  },
  {
    name: "Jonas Becker",
    role: "Product Lead, Aether Labs",
    quote:
      "The blend of craft and engineering elevated our studio perception overnight.",
    avatar: createAvatar("JB", "#a7baff"),
  },
  {
    name: "Selin Aksoy",
    role: "Brand Director, Nova",
    quote:
      "The motion system is subtle yet magnetic. Every interaction feels tailored.",
    avatar: createAvatar("SA", "#f2c98a"),
  },
];

export const stats = [
  { value: "12+", label: "Global awards" },
  { value: "48", label: "Premium launches" },
  { value: "7", label: "Core disciplines" },
  { value: "98", label: "Lighthouse score" },
];

export const socials = [
  { label: "Behance", href: "https://behance.net" },
  { label: "Dribbble", href: "https://dribbble.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Instagram", href: "https://instagram.com" },
];
