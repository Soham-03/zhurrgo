import type { Metadata } from "next";
import Link from "next/link";
import { Utensils, Hotel, Stethoscope, Warehouse, Store, Briefcase, FileCheck2, CalendarClock, LineChart, ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import CtaBand from "@/components/CtaBand";
import { contact } from "@/lib/data";

export const metadata: Metadata = {
  title: "Business",
  description: "Commercial pest management for restaurants, hotels, hospitals, warehouses, offices and retail.",
};

const sectors = [
  { icon: Utensils, name: "Restaurants & cafés", body: "Audit-ready programmes that keep kitchens inspection-clean." },
  { icon: Hotel, name: "Hotels & hospitality", body: "Discreet bedbug and rodent control that guests never notice." },
  { icon: Stethoscope, name: "Clinics & hospitals", body: "Low-toxicity protocols suited to sensitive environments." },
  { icon: Warehouse, name: "Warehouses", body: "Rodent stations and stored-product protection at scale." },
  { icon: Briefcase, name: "Offices", body: "After-hours service so your team never misses a beat." },
  { icon: Store, name: "Retail stores", body: "Quick, odourless visits before opening time." },
];

const pillars = [
  { icon: FileCheck2, title: "Compliance reports", body: "Digital service records after every visit, ready for food-safety and facility audits." },
  { icon: CalendarClock, title: "Scheduled programmes", body: "Weekly, fortnightly or monthly visits planned around your operating hours." },
  { icon: LineChart, title: "Trend tracking", body: "Activity logs from monitoring stations so issues are caught before they spread." },
];

export default function BusinessPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Business" }]}
        title="Pest management that"
        accent="protects your reputation."
        body="One pest sighting can cost a review, an audit or a contract. Zhurrgo for Business keeps every site clean, documented and compliant."
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={`mailto:${contact.businessEmail}`} className="rounded-full bg-beige-100 px-6 py-3.5 font-semibold text-forest-900 hover:bg-brass-light">
            Request a site survey
          </a>
          <a href={contact.phoneHref} className="rounded-full border border-beige-100/30 px-6 py-3.5 font-semibold hover:bg-beige-100/10">
            Call {contact.phone}
          </a>
        </div>
      </PageHero>

      <section className="py-24">
        <div className="container-z">
          <SectionHeading eyebrow="Industries" title="Built for the way" accent="you operate." />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {sectors.map((s) => (
              <div key={s.name} className="group rounded-3xl border border-beige-300 bg-beige-50 p-7 transition hover:-translate-y-1 hover:border-forest-600">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-forest-700/10 text-forest-700 transition group-hover:bg-forest-700 group-hover:text-beige-50">
                  <s.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-2xl">{s.name}</h3>
                <p className="mt-2 text-sm text-forest-900/65">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grain bg-forest-900 py-24 text-beige-100">
        <div className="container-z grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading light eyebrow="Why businesses switch" title="Less firefighting," accent="more foresight." />
            <Link href="/contact" className="mt-8 inline-flex items-center gap-2 font-semibold text-brass-light">
              Talk to our commercial team <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="space-y-4 lg:col-span-7">
            {pillars.map((p) => (
              <div key={p.title} className="flex gap-5 rounded-3xl border border-beige-100/10 bg-beige-100/5 p-6">
                <p.icon className="h-7 w-7 shrink-0 text-brass-light" />
                <div>
                  <h3 className="font-display text-xl text-beige-50">{p.title}</h3>
                  <p className="mt-1 text-sm text-beige-200/70">{p.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Let's survey your site." body="A specialist visits, maps risk areas and sends a tailored programme within 48 hours." />
    </>
  );
}
