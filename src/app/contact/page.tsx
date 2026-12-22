import type { Metadata } from "next";
import { Suspense } from "react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PageHero } from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Request a Waste Collection",
  description: "Contact us to request healthcare, industrial or commercial waste collection in Sri Lanka, or ask for a quotation.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  const details = [
    ["Company", site.name],
    ["Address", site.address],
    ["Telephone", site.phone],
    ["WhatsApp", site.whatsapp && `+${site.whatsapp}`],
    ["Email", site.email],
    ["Business hours", site.hours],
    ["Service areas", site.serviceAreas],
  ];
  return (
    <>
      <PageHero title="Request a waste collection" lead="Tell us about your waste and our team will discuss a suitable arrangement." crumbs={[{ href: "/contact", label: "Contact" }]} />
      <section className="wrap grid gap-12 py-20 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <h2 className="h2 mt-0">Contact details</h2>
          <dl className="mt-6 space-y-4">
            {details.map(([label, value]) => (
              <div key={label}>
                <dt className="eyebrow text-forest">{label}</dt>
                <dd className="mt-1">{value || "To be confirmed"}</dd>
              </div>
            ))}
          </dl>
          {site.address && (
            <iframe title="Our location on Google Maps" src={`https://maps.google.com/maps?q=${encodeURIComponent(site.address)}&output=embed`} loading="lazy" className="mt-8 aspect-4/3 w-full rounded-lg border-0" />
          )}
        </div>
        <div id="enquiry" className="card scroll-mt-24 sm:p-8">
          <h2 className="mb-5 text-2xl font-semibold text-forest">Enquiry form</h2>
          <Suspense fallback={<p>Loading the form…</p>}>
            <EnquiryForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}
