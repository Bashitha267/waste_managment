import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { services } from "@/lib/content";
import { site } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return { title: service.metaTitle, description: service.metaDescription, alternates: { canonical: `/services/${slug}` } };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();
  const enquiry = `/contact?service=${encodeURIComponent(service.formValue)}#enquiry`;

  return (
    <>
      <PageHero title={service.name} lead={service.short} crumbs={[{ href: "/services", label: "Our Services" }, { href: `/services/${slug}`, label: service.name }]} />
      <section className="wrap grid items-start gap-10 py-20 lg:grid-cols-2">
        <div>
          <p className="text-lg">{service.intro}</p>
          <Link href={enquiry} className="btn-primary mt-8">{service.cta}</Link>
        </div>
        <Image src={service.image} alt={service.alt} width={900} height={640} className="h-auto w-full rounded-lg" />
      </section>
      <section className="bg-mist py-20">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="h2 mt-0">{service.listTitle}</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {service.list.map((item) => <li key={item} className="card p-4">{item}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="h2 mt-0">{service.secondTitle}</h2>
            <ol className="mt-6 space-y-3">
              {service.second.map((item, i) => (
                <li key={item} className="card flex gap-4 p-4">
                  <span className="font-display font-semibold text-forest">{i + 1}</span>
                  {item}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <section className="wrap py-16 text-center">
        <h2 className="h2 mt-0">{service.cta}</h2>
        <p className="mt-3">Waste acceptance depends on classification, service capability and the applicable authorisations.</p>
        <Link href={enquiry} className="btn-primary mt-6">Send an enquiry</Link>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.name,
          description: service.metaDescription,
          areaServed: { "@type": "Country", name: "Sri Lanka" },
          url: `${site.url}/services/${slug}`,
          ...(site.hasRealName && { provider: { "@type": "Organization", name: site.name, url: site.url } }),
        }}
      />
    </>
  );
}
