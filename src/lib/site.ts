const env = (value: string | undefined) => value?.trim() || "";

export const site = {
  name: env(process.env.NEXT_PUBLIC_COMPANY_NAME) || "Company Name",
  hasRealName: Boolean(env(process.env.NEXT_PUBLIC_COMPANY_NAME)),
  url: (env(process.env.NEXT_PUBLIC_SITE_URL) || "http://localhost:3000").replace(/\/$/, ""),
  indexable: process.env.NEXT_PUBLIC_SITE_INDEXABLE === "true",
  tagline: "Responsible Waste Management. A Better Future for Generations to Come.",
  description:
    "Waste management company in Sri Lanka providing reliable, responsible waste collection for healthcare, industrial and commercial organisations.",
  phone: env(process.env.NEXT_PUBLIC_PHONE),
  whatsapp: env(process.env.NEXT_PUBLIC_WHATSAPP).replace(/\D/g, ""),
  email: env(process.env.NEXT_PUBLIC_EMAIL),
  address: env(process.env.NEXT_PUBLIC_ADDRESS),
  hours: env(process.env.NEXT_PUBLIC_HOURS),
  serviceAreas: env(process.env.NEXT_PUBLIC_SERVICE_AREAS),
  gaId: env(process.env.NEXT_PUBLIC_GA_ID),
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Our Services" },
  { href: "/industries", label: "Industries" },
  { href: "/compliance-safety", label: "Compliance & Safety" },
  { href: "/sustainability", label: "Sustainability" },
  { href: "/contact", label: "Contact" },
];
