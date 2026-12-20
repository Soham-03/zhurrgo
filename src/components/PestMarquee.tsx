import { services } from "@/lib/data";
import { serviceIcons } from "./serviceIcons";

export default function PestMarquee() {
  const row = [...services, ...services];
  return (
    <div className="relative overflow-hidden border-y border-forest-700/15 bg-beige-200 py-4">
      <div className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
        {row.map((s, i) => {
          const Icon = serviceIcons[s.slug];
          return (
            <span key={i} className="flex items-center gap-3 font-display text-xl text-forest-800 italic">
              <Icon className="h-5 w-5 text-forest-600" /> {s.name}
              <span className="ml-7 text-brass not-italic">✦</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
