import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { Journey } from "@/components/Journey";
import { PageHero } from "@/components/PageHero";
import { values } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Us",
  description: "Who we are: a Sri Lankan waste management service provider focused on responsible, reliable collection for healthcare, industrial and commercial organisations.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <>
      <PageHero title="About Us" lead="We believe the future of our environment is shaped by the decisions we make today." crumbs={[{ href: "/about", label: "About Us" }]} />
      <section className="wrap grid gap-10 py-20 lg:grid-cols-2">
        <div>
          <h2 className="h2 mt-0">Who we are</h2>
          <p className="mt-5">We are a Sri Lankan waste management service provider focused on delivering responsible and reliable waste collection solutions to healthcare, industrial and commercial organisations. We understand that effective waste management requires more than collection. It requires appropriate handling, operational discipline, regulatory awareness and responsible coordination throughout the process.</p>
          <p className="mt-4">We aim to build long-term partnerships with organisations seeking professional and responsible waste management solutions.</p>
        </div>
        <div>
          <h2 className="h2 mt-0">Our purpose</h2>
          <p className="mt-5">Our purpose is to help organisations manage waste responsibly through dependable collection services, appropriate handling and a strong commitment to environmental responsibility. We want to be part of a future where waste is managed with care, resources are valued and communities can enjoy cleaner and healthier surroundings.</p>
        </div>
      </section>
      <Journey />
      <section className="wrap py-20">
        <h2 className="h2 mt-0">Core values</h2>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v) => (
            <li key={v.title} className="card">
              <h3 className="text-lg font-semibold text-forest">{v.title}</h3>
              <p className="mt-2 text-sm">{v.text}</p>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand />
    </>
  );
}
