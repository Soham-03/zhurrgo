import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/lib/data";
import { serviceIcons } from "./serviceIcons";

export default function ServiceCard({ s, index }: { s: Service; index: number }) {
  const Icon = serviceIcons[s.slug];
  return (
    <Link
      href={`/services/${s.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-beige-300 bg-beige-50 p-6 transition duration-300 hover:-translate-y-1 hover:border-forest-600 hover:shadow-2xl hover:shadow-forest-900/10"
    >
      <span className="absolute right-5 top-4 font-display text-5xl text-beige-300 transition group-hover:text-forest-200">
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-forest-700 text-beige-50 transition group-hover:rotate-[-8deg] group-hover:bg-brass group-hover:text-forest-950">
        <Icon className="h-6 w-6" />
      </span>
      <h3 className="mt-6 font-display text-2xl text-forest-900">{s.name}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-forest-900/65">{s.tagline}</p>
      <div className="mt-6 flex items-center justify-between border-t border-beige-300 pt-4">
        <span className="text-sm">
          <span className="text-forest-900/50">from </span>
          <span className="font-semibold text-forest-800">₹{s.minPrice.toLocaleString("en-IN")}</span>
        </span>
        <span className="grid h-9 w-9 place-items-center rounded-full border border-beige-300 transition group-hover:border-forest-700 group-hover:bg-forest-700 group-hover:text-beige-50">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
