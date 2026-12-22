"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav, site } from "@/lib/site";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40 border-b border-leaf/20 bg-white">
      <div className="wrap flex h-18 max-w-7xl items-center justify-between gap-4">
        <Link href="/" className="shrink-0" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-5 text-sm xl:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} aria-current={active(item.href) ? "page" : undefined} className="py-2 hover:text-forest aria-[current=page]:font-semibold aria-[current=page]:text-forest">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          {site.phone && (
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hidden text-sm font-semibold text-forest 2xl:block">
              {site.phone}
            </a>
          )}
          <Link href="/contact#enquiry" className="btn-primary hidden sm:inline-flex">
            Request a Collection
          </Link>
          <button type="button" className="rounded-md border border-ink/30 px-3 py-2 text-sm font-semibold xl:hidden" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="max-h-[calc(100svh-4.5rem)] overflow-y-auto border-t border-leaf/20 xl:hidden">
          <ul className="wrap py-3">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setOpen(false)} aria-current={active(item.href) ? "page" : undefined} className="block py-3 aria-[current=page]:font-semibold aria-[current=page]:text-forest">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact#enquiry" onClick={() => setOpen(false)} className="btn-primary mt-2 w-full">
                Request a Collection
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
