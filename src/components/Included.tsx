import { ScanSearch, Leaf, Bug, Hammer, Brush, Award } from "lucide-react";
import { included } from "@/lib/data";
import SectionHeading from "./SectionHeading";

const icons = [ScanSearch, Leaf, Bug, Hammer, Brush, Award];

export default function Included() {
  return (
    <section className="py-24">
      <div className="container-z grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              eyebrow="What's included"
              title="Everything a proper job"
              accent="should have."
              body="No add-ons sprung on you at the door. Every residential service comes with all of this as standard."
            />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
          {included.map((item, i) => {
            const Icon = icons[i];
            return (
              <div
                key={item.title}
                className={`group rounded-3xl border p-7 transition duration-300 hover:-translate-y-1 ${
                  i === 1
                    ? "border-forest-700 bg-forest-700 text-beige-50"
                    : "border-beige-300 bg-beige-50 hover:border-forest-600"
                }`}
              >
                <Icon className={`h-7 w-7 ${i === 1 ? "text-brass-light" : "text-forest-600"}`} />
                <h3 className="mt-5 font-display text-2xl">{item.title}</h3>
                <p className={`mt-2 text-sm leading-relaxed ${i === 1 ? "text-beige-200/80" : "text-forest-900/65"}`}>{item.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
