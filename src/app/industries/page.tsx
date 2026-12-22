import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { industries } from "@/lib/content";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description: "Waste collection for healthcare, pharmaceutical, food and beverage, apparel, manufacturing, logistics and commercial organisations in Sri Lanka.",
  alternates: { canonical: "/industries" },
};

export default function Industries() {
  return (
    <>
      <PageHero title="Industries we serve" lead="Collection arrangements shaped by how your sector generates waste." crumbs={[{ href: "/industries", label: "Industries" }]} />
      <ul className="wrap grid gap-6 py-20 sm:grid-cols-2 lg:grid-cols-3">
        {industries.map((i) => (
          <li key={i.name} className="card overflow-hidden p-0">
            <Image src={i.image} alt="" width={600} height={400} className="aspect-3/2 w-full object-cover" />
            <div className="p-5">
              <h2 className="text-lg font-semibold text-forest">{i.name}</h2>
              <p className="mt-2 text-sm">{i.text}</p>
              <Link href={`/services/${i.service}`} className="mt-4 inline-block text-sm font-semibold text-forest underline">
                View the related service<span className="sr-only"> for {i.name}</span>
              </Link>
            </div>
          </li>
        ))}
      </ul>
      <CtaBand />
    </>
  );
}
