import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CopyCode from "@/components/CopyCode";
import CtaBand from "@/components/CtaBand";
import { offers } from "@/lib/data";

export const metadata: Metadata = {
  title: "Festive offers",
  description: "Current Zhurrgo discounts and coupon codes.",
};

export default function OffersPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Offers" }]} title="Festive offers," accent="freshly brewed." body="Copy a code and apply it at checkout. One code per booking." />
      <section className="py-20">
        <div className="container-z grid gap-6 md:grid-cols-3">
          {offers.map((o, i) => (
            <div
              key={o.code}
              className={`relative flex flex-col overflow-hidden rounded-[28px] p-8 ${
                i === 0 ? "grain bg-forest-700 text-beige-50" : "border border-beige-300 bg-beige-50"
              }`}
            >
              {/* ticket notches */}
              <span className="absolute -left-4 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full bg-beige-100" />
              <span className="absolute -right-4 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full bg-beige-100" />
              <span className={`w-fit rounded-full px-3 py-1 text-xs font-bold uppercase tracking-widest ${i === 0 ? "bg-brass text-forest-950" : "bg-forest-700/10 text-forest-700"}`}>
                {o.tag}
              </span>
              <h3 className="mt-6 font-display text-3xl leading-tight">{o.title}</h3>
              <p className={`mt-3 flex-1 text-sm ${i === 0 ? "text-beige-200/80" : "text-forest-900/65"}`}>{o.body}</p>
              <div className={`mt-8 border-t border-dashed pt-6 ${i === 0 ? "border-beige-100/25" : "border-beige-300"}`}>
                <CopyCode code={o.code} />
              </div>
            </div>
          ))}
        </div>
        <p className="container-z mt-8 text-center text-xs text-forest-900/50">
          Offers are illustrative. Terms apply; cannot be combined with other discounts.
        </p>
      </section>
      <CtaBand />
    </>
  );
}
