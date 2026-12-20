"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

export default function FaqAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-forest-700/15 border-y border-forest-700/15">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-6 py-5 text-left"
              aria-expanded={isOpen}
            >
              <span className="font-display text-xl text-forest-900">{f.q}</span>
              <span
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition duration-300 ${
                  isOpen ? "rotate-45 border-forest-700 bg-forest-700 text-beige-50" : "border-forest-700/30 text-forest-800"
                }`}
              >
                <Plus className="h-4 w-4" />
              </span>
            </button>
            <div className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr] pb-5" : "grid-rows-[0fr]"}`}>
              <p className="overflow-hidden pr-14 leading-relaxed text-forest-900/70">{f.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
