import { Quote, Star } from "lucide-react";
import { testimonials } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function Testimonials() {
  return (
    <section className="bg-beige-200/60 py-24">
      <div className="container-z">
        <SectionHeading center eyebrow="Sample reviews" title="Homes that" accent="breathe easier." />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <figure
              key={i}
              className={`relative flex flex-col rounded-3xl p-7 ${
                i === 1 ? "bg-forest-800 text-beige-100 md:-translate-y-6" : "border border-beige-300 bg-beige-50"
              }`}
            >
              <Quote className={`h-8 w-8 ${i === 1 ? "text-brass-light" : "text-forest-300"}`} />
              <div className="mt-4 flex gap-0.5">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-brass text-brass" />
                ))}
              </div>
              <blockquote className={`mt-4 flex-1 font-display text-lg leading-snug ${i === 1 ? "" : "text-forest-900"}`}>
                {t.text}
              </blockquote>
              <figcaption className={`mt-6 border-t pt-4 text-sm ${i === 1 ? "border-beige-100/15" : "border-beige-300"}`}>
                <p className="font-semibold">{t.name}</p>
                <p className={i === 1 ? "text-beige-200/60" : "text-forest-900/55"}>
                  {t.city} · {t.service}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
