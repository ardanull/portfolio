const createImage = (label: string, tone: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1400" height="900">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${tone}" stop-opacity="0.7"/>
          <stop offset="100%" stop-color="#0b0b12" stop-opacity="1"/>
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#g)"/>
      <rect x="80" y="80" width="1240" height="740" rx="48" fill="rgba(12,12,18,0.7)" stroke="rgba(255,255,255,0.12)"/>
      <text x="120" y="190" fill="white" font-family="Arial" font-size="56" letter-spacing="2">${label}</text>
      <text x="120" y="250" fill="rgba(255,255,255,0.6)" font-family="Arial" font-size="24">Premium Portfolio Preview</text>
    </svg>`,
  )}`;

export type Work = {
  slug: string;
  title: string;
  client: string;
  year: string;
  role: string;
  stack: string[];
  description: string;
  cover: string;
  gallery: string[];
  metrics: { label: string; value: string }[];
  problem: string;
  solution: string;
  highlights: string[];
  techDetails: string[];
};

export const works: Work[] = [
  {
    slug: "lumen-archive",
    title: "Lumen Archive",
    client: "Lumen Gallery",
    year: "2025",
    role: "Creative Direction, 3D Web",
    stack: ["Next.js", "R3F", "Lenis", "Framer Motion"],
    description:
      "Immersive exhibition platform blending editorial storytelling with real-time 3D product staging.",
    cover: createImage("Lumen Archive", "#7de3d6"),
    gallery: [
      createImage("Immersive Hero", "#7de3d6"),
      createImage("Collection View", "#6cb9ff"),
      createImage("Editorial Spread", "#b7a7ff"),
    ],
    metrics: [
      { label: "Engagement lift", value: "+42%" },
      { label: "Bounce rate", value: "-28%" },
      { label: "Avg. session", value: "5m 14s" },
    ],
    problem:
      "Lumen needed a digital gallery that felt as tactile and curated as their physical exhibitions.",
    solution:
      "We built a cinematic narrative flow with layered depth, soft gradients, and responsive 3D lighting.",
    highlights: [
      "Scroll-driven scene choreography",
      "Dynamic case routing with SEO metadata",
      "Premium typography system with grid rhythm",
    ],
    techDetails: [
      "MeshPhysicalMaterial sculpt with transmission and clearcoat",
      "Lazy-loaded 3D bundle on hero only",
      "Motion reduced experience for low-end devices",
    ],
  },
  {
    slug: "aether-studio",
    title: "Aether Studio",
    client: "Aether Labs",
    year: "2024",
    role: "Lead Design, Full-stack",
    stack: ["Next.js", "TypeScript", "TailwindCSS"],
    description:
      "Premium brand showcase with editorial layouts, case study detail, and frictionless contact flow.",
    cover: createImage("Aether Studio", "#f2c98a"),
    gallery: [
      createImage("Studio Hero", "#f2c98a"),
      createImage("Work Grid", "#9ad0c2"),
      createImage("Process Flow", "#8ba9ff"),
    ],
    metrics: [
      { label: "Lead conversion", value: "+31%" },
      { label: "Page speed", value: "95" },
      { label: "Inquiries", value: "+2.4x" },
    ],
    problem:
      "Aether needed to elevate their perception from boutique to flagship studio.",
    solution:
      "We crafted a minimal, high-end aesthetic with micro-interactions and refined UI rhythm.",
    highlights: [
      "Sticky navigation with active section highlight",
      "Service architecture with consistent card system",
      "Performance-first imagery pipeline",
    ],
    techDetails: [
      "Next/Image powered reveal transitions",
      "Smart grid with 12-column layout",
      "Accessibility pass with semantic HTML",
    ],
  },
  {
    slug: "nova-commerce",
    title: "Nova Commerce",
    client: "Nova",
    year: "2024",
    role: "Product Design, Motion",
    stack: ["Next.js", "Framer Motion", "R3F"],
    description:
      "High-touch product launch site with depth, parallax galleries, and a kinetic showcase.",
    cover: createImage("Nova Commerce", "#a8f0c8"),
    gallery: [
      createImage("Launch Frame", "#a8f0c8"),
      createImage("Product Grid", "#6b8cff"),
      createImage("Spec Panel", "#f0b8c8"),
    ],
    metrics: [
      { label: "Waitlist signups", value: "+18k" },
      { label: "Conversion", value: "+26%" },
      { label: "Return visits", value: "+39%" },
    ],
    problem:
      "Nova wanted a launch story that balanced performance with luxury motion detail.",
    solution:
      "Layered parallax and controlled micro-interactions delivered movement without clutter.",
    highlights: [
      "Parallax gallery with lightbox focus",
      "Motion tokens with eased timings",
      "Structured storytelling modules",
    ],
    techDetails: [
      "Motion values shared across sections",
      "Scroll-driven transforms with fallbacks",
      "Dynamic import for heavy visuals",
    ],
  },
  {
    slug: "helios-fintech",
    title: "Helios Fintech",
    client: "Helios Capital",
    year: "2023",
    role: "Creative Developer",
    stack: ["Next.js", "TypeScript", "Three.js"],
    description:
      "Institutional-grade fintech site combining clarity, trust, and elegant data storytelling.",
    cover: createImage("Helios Fintech", "#9ddcff"),
    gallery: [
      createImage("Data Hero", "#9ddcff"),
      createImage("Insight Grid", "#b3a3ff"),
      createImage("Trust Layer", "#c6f0b8"),
    ],
    metrics: [
      { label: "Investor leads", value: "+22%" },
      { label: "Time on page", value: "+44%" },
      { label: "Accessibility", value: "98" },
    ],
    problem:
      "Helios required a premium site that felt both sophisticated and frictionless.",
    solution:
      "We introduced light depth cues, structured typography, and clean motion accents.",
    highlights: [
      "Accessible color system with mono focus",
      "Static-first pages with selective motion",
      "High-fidelity component library",
    ],
    techDetails: [
      "Optimized build with route-based bundles",
      "Semantic markup across sections",
      "Reduced motion defaults for compliance",
    ],
  },
];

export const getWorkBySlug = (slug: string) =>
  works.find((work) => work.slug === slug);
