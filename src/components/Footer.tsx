import Link from "next/link";
import { services } from "@/lib/content";
import { nav, site } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-ink text-sm text-white/80">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4">{site.tagline}</p>
        </div>
        <FooterList title="Quick links" links={[...nav, { href: "/faq", label: "FAQ" }]} />
        <FooterList title="Services" links={services.map((s) => ({ href: `/services/${s.slug}`, label: s.name }))} />
        <div>
          <h2 className="eyebrow text-mint">Contact</h2>
          <ul className="mt-4 space-y-2">
            <li>{site.address || "Address to be confirmed"}</li>
            <li>{site.phone || "Telephone to be confirmed"}</li>
            <li>{site.email ? <a href={`mailto:${site.email}`}>{site.email}</a> : "Email to be confirmed"}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="wrap flex flex-wrap justify-between gap-3 py-5">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="flex gap-4">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms & Conditions</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterList({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h2 className="eyebrow text-mint">{title}</h2>
      <ul className="mt-4 space-y-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="hover:text-white">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
