import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms & Conditions for this website.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <>
      <PageHero title="Terms & Conditions" crumbs={[{ href: "/terms", label: "Terms & Conditions" }]} />
      <div className="wrap max-w-3xl py-16">
        {/* Draft wording: management or a legal adviser must approve it before launch. */}
        <p className="card font-semibold">Draft, pending company approval.</p>
        {[
      ["Website content", "Information on this website is general and does not form an offer or a contract."],
      ["Services", "All services depend on waste classification, service capability, applicable authorisations and an agreed arrangement."],
      ["Enquiries", "Sending an enquiry does not guarantee that a waste stream will be accepted."],
        ].map(([heading, text]) => (
          <section key={heading} className="mt-8">
            <h2 className="text-xl font-semibold text-forest">{heading}</h2>
            <p className="mt-2">{text}</p>
          </section>
        ))}
      </div>
    </>
  );
}
