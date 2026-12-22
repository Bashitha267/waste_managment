import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Responsible Waste Management & Sustainability",
  description: "Our sustainability priorities: responsible waste handling, resource-conscious thinking, environmental protection and responsible partnerships.",
  alternates: { canonical: "/sustainability" },
};

const priorities = [
  { title: "Responsible waste handling", text: "Support appropriate segregation, collection, handling and handover practices for accepted waste categories." },
  { title: "Resource-conscious thinking", text: "Where suitable and lawful, encourage customers to consider waste prevention, reuse and recycling before disposal." },
  { title: "Environmental protection", text: "Promote practices that help prevent irresponsible dumping, uncontrolled disposal and avoidable environmental harm." },
  { title: "Responsible partnerships", text: "Coordinate with authorised downstream providers where treatment, recovery or disposal is undertaken by third parties." },
  { title: "Awareness and collaboration", text: "Share practical guidance with customers and encourage employees and partners to take part in responsible practices." },
  { title: "Continuous improvement", text: "Review operational practices and identify realistic opportunities to improve efficiency and environmental performance." },
];

export default function Sustainability() {
  return (
    <>
      <PageHero title="A Better Future Starts with Responsible Waste Management." lead="Every organisation has a role to play in reducing the impact of waste on the environment. We aim to support that responsibility." crumbs={[{ href: "/sustainability", label: "Sustainability" }]} />
      <section className="wrap py-20">
        <h2 className="h2 mt-0">Our sustainability priorities</h2>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {priorities.map((p) => (
            <li key={p.title} className="card">
              <h3 className="text-lg font-semibold text-forest">{p.title}</h3>
              <p className="mt-2 text-sm">{p.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-14 rounded-lg bg-mist p-8">
          <h2 className="text-2xl font-semibold text-forest">A shared responsibility</h2>
          <p className="mt-3 max-w-3xl">Sustainability is not achieved by one organisation alone. It requires cooperation between businesses, communities, service providers and authorised waste management partners. We aim to work with our customers to make responsible waste management a practical part of everyday operations.</p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
