const paths = {
  leaf: "M5 19C4 9 10 4 20 4c0 10-6 16-15 15Zm0 0 9-9",
  shield: "M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6l-7-3Zm-3 9 2 2 4-4",
  people: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-6 9c0-4 3-6 6-6s6 2 6 6m1-9a3 3 0 0 0 0-6m1 9c2.5.5 4 2.5 4 6",
  cycle: "M4 12a8 8 0 0 1 13.7-5.6L20 9m0-5v5h-5m5 3a8 8 0 0 1-13.7 5.6L4 15m0 5v-5h5",
};

export function Icon({ name, className = "size-8" }: { name: keyof typeof paths; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
