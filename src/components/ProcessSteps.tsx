import { ScanSearch, ClipboardList, Bug, Hammer, Sparkles, ShieldCheck } from "lucide-react";
import { processSteps } from "@/lib/data";
import SectionHeading from "./SectionHeading";

const icons = [ScanSearch, ClipboardList, Bug, Hammer, Sparkles];

export default function ProcessSteps() {
  return (
    <section className="grain relative overflow-hidden bg-forest-900 py-24 text-beige-100">
      <div className="scales absolute inset-0 opacity-30 [mask-image:linear-gradient(to_left,black,transparent_60%)]" />
      <div className="container-z relative">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            light
            eyebrow="How it works"
            title="Five careful steps,"
            accent="zero guesswork."
            body="Every Zhurrgo visit follows the same routine, so you know exactly what's happening in your home."
          />
          <div className="flex items-center gap-3 rounded-2xl border border-brass/40 bg-brass/10 px-5 py-4">
            <ShieldCheck className="h-8 w-8 text-brass-light" />
            <div>
              <p className="font-semibold text-beige-50">Service warranty</p>
              <p className="text-sm text-beige-200/70">Free re-treatment if pests return</p>
            </div>
          </div>
        </div>

        <ol className="relative mt-16 grid gap-6 md:grid-cols-5">
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-brass/50 to-transparent md:block" />
          {processSteps.map((s, i) => {
            const Icon = icons[i];
            return (
              <li key={s.title} className="group relative">
                <div className="relative grid h-14 w-14 place-items-center rounded-full border border-brass/50 bg-forest-900 text-brass-light transition duration-300 group-hover:bg-brass group-hover:text-forest-950">
                  <Icon className="h-6 w-6" />
                  <span className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-beige-100 text-[11px] font-bold text-forest-900">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-2xl text-beige-50">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-beige-200/70">{s.body}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
