import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { Gallery } from "@/components/Gallery";
import { Icon } from "@/components/Icon";
import { Journey } from "@/components/Journey";
import { Reveal } from "@/components/Reveal";
import { industries, reasons, services, whyItMatters } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `Waste Management Company in Sri Lanka | ${site.name}` },
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-forest text-white">
        <p aria-hidden="true" className="pointer-events-none absolute -bottom-[0.2em] left-0 -z-10 font-display text-[14.5vw] leading-none font-semibold whitespace-nowrap text-white/5">
          RESPONSIBLE
        </p>
        <div className="wrap grid min-h-[calc(100svh-4.5rem)] max-w-7xl items-center gap-10 py-12 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="eyebrow text-mint">Waste management in Sri Lanka</p>
            <h1 className="mt-5 text-4xl leading-tight font-semibold sm:text-5xl xl:text-6xl">
              Building a Cleaner Future, <span className="text-mint">One Responsible Action</span> at a Time.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/85">
              We provide reliable waste collection and responsible waste management solutions for healthcare, industrial and commercial organisations. Together with our customers and authorised partners, we work towards safer waste practices and a better future for the next generation.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact#enquiry" className="btn-light">Request a Collection</Link>
              <Link href="/services" className="btn-outline">Explore Our Services</Link>
              <Link href="/sustainability" className="btn-outline">Our Commitment to Sustainability</Link>
            </div>
          </div>
          <div className="mx-auto w-full max-w-lg overflow-hidden rounded-tl-[45%] rounded-br-[45%] rounded-tr-2xl rounded-bl-2xl ring-8 ring-leaf/40">
            <Image src="/images/hero.svg" alt="Illustration of a waste collection vehicle and team member in a green city" width={900} height={1000} preload className="aspect-9/10 max-h-[70svh] w-full object-cover" />
          </div>
        </div>
      </section>

      <section className="py-20" aria-labelledby="who">
        <div className="wrap">
          <div className="relative">
            <Image src="/images/gallery-wide.svg" alt="Illustration of a collection round outside business premises" width={1600} height={760} className="aspect-4/3 w-full rounded-lg object-cover sm:aspect-21/10" />
            <Reveal className="relative z-10 mx-4 -mt-16 lg:absolute lg:right-8 lg:bottom-8 lg:mx-0 lg:mt-0 lg:max-w-md">
              <div className="rounded-lg bg-forest p-7 text-white shadow-xl">
                <p className="eyebrow text-mint">Who we are</p>
                <h2 id="who" className="mt-3 text-2xl font-semibold">A better future begins with how we manage waste today</h2>
                <p className="mt-3 text-sm text-white/85">
                  Through dependable collection services, appropriate handling and responsible coordination, we support organisations in managing their waste with greater care and accountability.
                </p>
                <Link href="/about" className="btn-light mt-5">Learn More About Us</Link>
              </div>
            </Reveal>
          </div>
          <Gallery />
        </div>
      </section>

      <Journey />

      <section className="bg-forest py-20 text-white" aria-labelledby="why-matters">
        <div className="wrap">
          <p className="eyebrow text-mint">Sustainability</p>
          <h2 id="why-matters" className="mt-3 text-3xl font-semibold sm:text-4xl">Why responsible waste management matters</h2>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {whyItMatters.map((item) => (
              <li key={item.title} className="border-t border-leaf pt-6">
                <Icon name={item.icon} className="size-10 text-mint" />
                <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-white/80">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="overflow-x-clip pt-20" aria-labelledby="services">
        <div className="wrap text-center">
          <p className="eyebrow text-forest">What we do</p>
          <h2 id="services" className="h2">Our waste collection services</h2>
        </div>
        <div className="mt-12">
          {services.map((service, i) => {
            const imageLeft = i % 2 === 1;
            return (
              <article key={service.slug} className="grid odd:bg-mist lg:grid-cols-2">
                <Reveal from={imageLeft ? "left" : "right"} className={imageLeft ? "" : "lg:order-2"}>
                  <Image src={service.image} alt={service.alt} width={900} height={640} className="h-full max-h-112 w-full object-cover" />
                </Reveal>
                <div className="flex flex-col items-start justify-center px-5 py-12 sm:px-12 lg:px-16">
                  <h3 className="text-2xl font-semibold text-forest sm:text-3xl">{service.name}</h3>
                  <p className="mt-4 max-w-lg">{service.short}</p>
                  <Link href={`/services/${service.slug}`} className="btn-primary mt-6">
                    View service<span className="sr-only">: {service.name}</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="py-20" aria-labelledby="industries">
        <div className="wrap">
          <p className="eyebrow text-forest">Who we help</p>
          <h2 id="industries" className="h2">Industries we serve</h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => (
              <li key={industry.name}>
                <Link href={`/services/${industry.service}`} className="card group block h-full overflow-hidden p-0 hover:border-forest">
                  <Image src={industry.image} alt="" width={600} height={400} className="aspect-3/2 w-full object-cover" />
                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-forest group-hover:underline">{industry.name}</h3>
                    <p className="mt-2 text-sm">{industry.text}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-mist py-20" aria-labelledby="partner">
        <div className="wrap grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 id="partner" className="h2">Why partner with us?</h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {reasons.map((r) => (
                <li key={r.title} className="card">
                  <h3 className="font-semibold text-forest">{r.title}</h3>
                  <p className="mt-2 text-sm">{r.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="self-end rounded-lg border-2 border-forest bg-white p-8">
            <Icon name="shield" className="size-12 text-forest" />
            <h2 className="mt-4 text-2xl font-semibold text-forest">Committed to Responsible Waste Management</h2>
            <p className="mt-3">
              Our services are undertaken in accordance with the applicable licences, approvals and regulatory requirements governing our authorised activities.
            </p>
            <Link href="/compliance-safety" className="btn-primary mt-6">View Our Compliance Commitment</Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
