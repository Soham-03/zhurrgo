import { stats } from "@/lib/data";

export default function StatsBand() {
  return (
    <section className="container-z -mt-12 relative z-10">
      <div className="grid grid-cols-2 overflow-hidden rounded-3xl border border-beige-300 bg-beige-50 shadow-xl shadow-forest-900/10 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`px-3 py-7 text-center sm:p-7 ${i % 2 === 0 ? "border-r" : ""} ${i < 2 ? "border-b lg:border-b-0" : ""} ${
              i === 1 ? "lg:border-r" : ""
            } border-beige-300`}
          >
            <p className="font-display text-3xl font-medium text-forest-700 sm:text-5xl">{s.value}</p>
            <p className="mt-1 text-sm text-forest-900/60">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
