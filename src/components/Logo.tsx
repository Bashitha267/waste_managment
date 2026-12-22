import { site } from "@/lib/site";

// Placeholder mark: replace with the approved company logo.
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`flex items-center gap-2 font-display text-lg font-semibold ${light ? "text-white" : "text-forest"}`}>
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <path d="M4 28C2 12 12 3 29 3c0 17-9 27-25 25Z" fill="#6d9b75" />
        <path d="M6 27 21 11" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      {site.name}
    </span>
  );
}
