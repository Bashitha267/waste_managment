import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { faqs } from "@/lib/content";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers about our waste collection services, who can request them, scheduling, records and accepted waste types.",
  alternates: { canonical: "/faq" },
};

export default function Faq() {
  return (
    <>
      <PageHero title="Frequently asked questions" crumbs={[{ href: "/faq", label: "FAQ" }]} />
      <div className="wrap max-w-3xl space-y-3 py-20">
        {faqs.map((f) => (
          <details key={f.q} className="card group p-0">
            <summary className="cursor-pointer p-5 font-semibold text-forest">{f.q}</summary>
            <p className="px-5 pb-5">{f.a}</p>
          </details>
        ))}
      </div>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <CtaBand />
    </>
  );
}
