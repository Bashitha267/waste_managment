import Link from "next/link";
import { site } from "@/lib/site";
import { JsonLd } from "./JsonLd";

type Crumb = { href: string; label: string };

export function PageHero({ title, lead, crumbs }: { title: string; lead?: string; crumbs: Crumb[] }) {
  const trail = [{ href: "/", label: "Home" }, ...crumbs];
  return (
    <section className="bg-forest text-white">
      <div className="wrap py-14 sm:py-20">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap gap-2 text-sm text-mint">
            {trail.map((c, i) => (
              <li key={c.href} className="flex gap-2">
                {i > 0 && <span aria-hidden="true">/</span>}
                {i === trail.length - 1 ? <span aria-current="page">{c.label}</span> : <Link href={c.href} className="underline">{c.label}</Link>}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="mt-5 max-w-3xl text-4xl font-semibold sm:text-5xl">{title}</h1>
        {lead && <p className="mt-5 max-w-2xl text-lg text-white/85">{lead}</p>}
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: trail.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: `${site.url}${c.href}` })),
        }}
      />
    </section>
  );
}
