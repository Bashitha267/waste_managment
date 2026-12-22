import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Waste Collection Services in Sri Lanka",
  description: "Healthcare and surgical, industrial and commercial waste collection services in Sri Lanka, within applicable authorisations.",
  alternates: { canonical: "/services" },
};

export default function Services() {
  return (
    <>
      <PageHero title="Waste collection services" lead="Healthcare, industrial and commercial waste collection, arranged around your organisation." crumbs={[{ href: "/services", label: "Our Services" }]} />
      <ul className="wrap grid gap-6 py-20 lg:grid-cols-3">
        {services.map((s) => (
          <li key={s.slug} className="card flex flex-col overflow-hidden p-0">
            <Image src={s.image} alt={s.alt} width={900} height={640} className="aspect-7/5 w-full object-cover" />
            <div className="flex grow flex-col items-start p-6">
              <h2 className="text-xl font-semibold text-forest">{s.name}</h2>
              <p className="mt-3 grow">{s.short}</p>
              <Link href={`/services/${s.slug}`} className="btn-primary mt-6">View service<span className="sr-only">: {s.name}</span></Link>
            </div>
          </li>
        ))}
      </ul>
      <CtaBand />
    </>
  );
}
