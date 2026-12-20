"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, Phone, X, Gift } from "lucide-react";
import Logo from "./Logo";
import { services, contact } from "@/lib/data";
import { serviceIcons } from "./serviceIcons";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/business", label: "Business" },
  { href: "/services", label: "Services", dropdown: true },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50">
      {/* Announcement bar */}
      <div className="bg-forest-900 text-beige-200">
        <div className="container-z flex h-9 items-center justify-between text-xs">
          <p className="truncate">
            <span className="text-brass-light">✦</span> Festive season: 30% off your first service with code{" "}
            <span className="font-semibold text-beige-50">ZHURR30</span>
          </p>
          <a href={contact.phoneHref} className="hidden items-center gap-1.5 hover:text-beige-50 sm:flex">
            <Phone className="h-3.5 w-3.5" /> {contact.phone}
          </a>
        </div>
      </div>

      <nav
        className={`border-b transition-all duration-300 ${
          scrolled
            ? "border-beige-300/70 bg-beige-100/85 shadow-[0_8px_30px_-12px_rgb(10_34_20/0.25)] backdrop-blur-lg"
            : "border-transparent bg-beige-100"
        }`}
      >
        <div className="container-z flex h-18 items-center justify-between gap-6 py-3">
          <Logo />

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((l) =>
              l.dropdown ? (
                <li key={l.href} className="group relative">
                  <Link
                    href={l.href}
                    className={`flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition ${
                      isActive(l.href) ? "bg-forest-700 text-beige-50" : "text-forest-800 hover:bg-beige-200"
                    }`}
                  >
                    {l.label}
                    <ChevronDown className="h-4 w-4 transition group-hover:rotate-180" />
                  </Link>
                  <div className="invisible absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                    <div className="grid grid-cols-2 gap-1 rounded-2xl border border-beige-300 bg-beige-50 p-3 shadow-2xl shadow-forest-900/15">
                      {services.map((s) => {
                        const Icon = serviceIcons[s.slug];
                        return (
                          <Link
                            key={s.slug}
                            href={`/services/${s.slug}`}
                            className="flex items-start gap-3 rounded-xl p-3 transition hover:bg-beige-200/70"
                          >
                            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-forest-700/10 text-forest-700">
                              <Icon className="h-4.5 w-4.5" />
                            </span>
                            <span>
                              <span className="block text-sm font-semibold text-forest-900">{s.name}</span>
                              <span className="line-clamp-1 text-xs text-forest-900/60">{s.tagline}</span>
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </li>
              ) : (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                      isActive(l.href) ? "bg-forest-700 text-beige-50" : "text-forest-800 hover:bg-beige-200"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              )
            )}
          </ul>

          <div className="hidden items-center gap-2 lg:flex">
            <Link
              href="/offers"
              className="inline-flex items-center gap-1.5 rounded-full border border-brass/60 px-4 py-2 text-sm font-semibold text-forest-800 transition hover:bg-brass/15"
            >
              <Gift className="h-4 w-4 text-brass" /> Offers
            </Link>
            <Link
              href="/#book"
              className="rounded-full bg-forest-700 px-5 py-2.5 text-sm font-semibold text-beige-50 shadow-lg shadow-forest-700/25 transition hover:bg-forest-800"
            >
              Book a visit
            </Link>
          </div>

          <button
            className="grid h-10 w-10 place-items-center rounded-full bg-forest-700 text-beige-50 lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        <div className={`overflow-hidden transition-[max-height] duration-500 lg:hidden ${open ? "max-h-[85vh]" : "max-h-0"}`}>
          <div className="container-z max-h-[80vh] space-y-1 overflow-y-auto pb-6">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`block rounded-xl px-4 py-3 font-medium ${
                  isActive(l.href) ? "bg-forest-700 text-beige-50" : "text-forest-800 hover:bg-beige-200"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <div className="grid grid-cols-2 gap-2 pt-2">
              {services.map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}`} className="rounded-lg bg-beige-200/60 px-3 py-2 text-sm text-forest-800">
                  {s.name}
                </Link>
              ))}
            </div>
            <div className="flex gap-2 pt-3">
              <Link href="/offers" className="flex-1 rounded-full border border-brass px-4 py-3 text-center text-sm font-semibold">
                Offers
              </Link>
              <Link href="/#book" className="flex-1 rounded-full bg-forest-700 px-4 py-3 text-center text-sm font-semibold text-beige-50">
                Book a visit
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
