import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for this website.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <>
      <PageHero title="Privacy Policy" crumbs={[{ href: "/privacy", label: "Privacy Policy" }]} />
      <div className="wrap max-w-3xl py-16">
        {/* Draft wording: management or a legal adviser must approve it before launch. */}
        <p className="card font-semibold">Draft, pending company approval.</p>
        {[
      ["What we collect", "The details you enter in the enquiry form, such as your organisation, name, contact details, collection location and waste information."],
      ["How we use it", "To respond to your enquiry and arrange services. We do not sell your information."],
      ["Who can see it", "Our team and the service providers that deliver our email and website. Where analytics are enabled, they collect information about how the site is used."],
      ["Your choices", "Contact us to ask to see, correct or delete the information you have sent."],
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
