import Link from "next/link";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import Logo from "./Logo";
import { services, contact } from "@/lib/data";

const company = [
  { href: "/about", label: "About us" },
  { href: "/business", label: "For business" },
  { href: "/offers", label: "Offers" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
  { href: "/#faq", label: "FAQs" },
];

const socials = ["Instagram", "Facebook", "YouTube", "X"];

export default function Footer() {
  return (
    <footer className="grain relative overflow-hidden bg-forest-950 text-beige-200">
      <div className="scales pointer-events-none absolute inset-x-0 top-0 h-40 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />

      <div className="container-z relative grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo light />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-beige-200/70">
            Quiet, careful pest control for homes and businesses. Odourless treatments, trained technicians, and a
            warranty on every visit.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {socials.map((s) => (
              <a
                key={s}
                href="#"
                className="rounded-full border border-beige-200/15 px-3.5 py-1.5 text-xs text-beige-200/80 transition hover:border-brass hover:text-brass-light"
              >
                {s}
              </a>
            ))}
          </div>
        </div>

        <div className="md:col-span-3">
          <h3 className="font-display text-lg text-beige-50">Our services</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="text-beige-200/70 transition hover:text-brass-light">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <h3 className="font-display text-lg text-beige-50">Company</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {company.map((c) => (
              <li key={c.href}>
                <Link href={c.href} className="text-beige-200/70 transition hover:text-brass-light">
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h3 className="font-display text-lg text-beige-50">Get in touch</h3>
          <ul className="mt-4 space-y-3 text-sm text-beige-200/80">
            <li>
              <a href={contact.phoneHref} className="flex items-center gap-2.5 hover:text-brass-light">
                <Phone className="h-4 w-4 text-brass" /> {contact.phone} <span className="text-beige-200/50">(toll-free)</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className="flex items-center gap-2.5 hover:text-brass-light">
                <Mail className="h-4 w-4 text-brass" /> {contact.email}
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.businessEmail}`} className="flex items-center gap-2.5 hover:text-brass-light">
                <Mail className="h-4 w-4 text-brass" /> {contact.businessEmail}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 text-brass" /> 18 cities across India
            </li>
          </ul>
          <Link
            href="/#book"
            className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-beige-100 px-5 py-2.5 text-sm font-semibold text-forest-900 transition hover:bg-brass-light"
          >
            Book a visit <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="relative border-t border-beige-200/10">
        <div className="container-z flex flex-col items-center justify-between gap-3 py-6 text-xs text-beige-200/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Zhurrgo Pest Solutions. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-beige-100">Privacy</a>
            <a href="#" className="hover:text-beige-100">Terms</a>
            <a href="#" className="hover:text-beige-100">Refund policy</a>
          </div>
        </div>
        <p
          aria-hidden="true"
          className="pointer-events-none select-none text-center font-display text-[22vw] leading-[0.75] font-semibold tracking-tighter text-beige-100/[0.04]"
        >
          zhurrgo
        </p>
      </div>
    </footer>
  );
}
