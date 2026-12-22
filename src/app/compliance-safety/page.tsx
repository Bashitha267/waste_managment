import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Compliance & Safety",
  description: "How we approach licences, safety, documentation and traceability for regulated waste collection in Sri Lanka.",
  alternates: { canonical: "/compliance-safety" },
};

const groups = [
  { title: "Health and safety", items: ["Appropriate handling and packaging", "Personnel safety and protective equipment", "Safe collection and transportation procedures", "Incident prevention and response arrangements"] },
  { title: "Documentation and traceability", items: ["Collection records and waste quantity records", "Collection date and location", "Customer handover records", "Receiving-facility documentation and disposal confirmation, where available"] },
];

export default function Compliance() {
  return (
    <>
      <PageHero title="Compliance & Safety" lead="Waste management is a regulated activity that requires appropriate authorisations, operational controls and responsible handling." crumbs={[{ href: "/compliance-safety", label: "Compliance & Safety" }]} />
      <section className="wrap py-20">
        <p className="max-w-3xl text-lg">Our services are undertaken in accordance with the applicable environmental laws, licence conditions and regulatory requirements governing our authorised activities. We remain committed to maintaining responsible operating practices and supporting the safe and appropriate management of waste.</p>
        <h2 className="h2 mt-14">Licences and authorisations</h2>
        {/* Add each verified licence here: issuing authority, exact title, activity, waste scope and validity. */}
        <p className="card mt-6 max-w-3xl">Licence details will be published here once they have been verified. Please contact us for information about our current authorisations.</p>
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {groups.map((g) => (
            <div key={g.title} className="card">
              <h2 className="text-xl font-semibold text-forest">{g.title}</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5">{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
        <p className="mt-10">Regulatory reference: <a href="https://www.cea.lk/" rel="noopener noreferrer" target="_blank" className="font-semibold text-forest underline">Central Environmental Authority of Sri Lanka</a></p>
      </section>
      <CtaBand />
    </>
  );
}
