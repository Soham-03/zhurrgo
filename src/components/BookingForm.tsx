"use client";

import { useMemo, useState } from "react";
import { Check, MapPin, Phone, Sparkles, Sun, Sunset, Tag } from "lucide-react";
import { services, contact, type PestSlug } from "@/lib/data";

type Mode = "residential" | "commercial";

const premises: Record<Mode, string[]> = {
  residential: ["1 BHK", "2 BHK", "3 BHK", "4 BHK+", "Independent house / villa"],
  commercial: ["Office", "Restaurant / café", "Retail store", "Warehouse", "Clinic / hospital"],
};

const frequencies = [
  { id: "once", label: "One-time", visits: 1, discount: 0 },
  { id: "quarterly", label: "Quarterly (2 visits / 6 mo)", visits: 2, discount: 0.1 },
  { id: "annual", label: "Annual Shield (4 visits)", visits: 4, discount: 0.25 },
] as const;

const serviceTypes = [
  { id: "standard", label: "Standard", mult: 1 },
  { id: "herbal", label: "Herbal / odourless", mult: 1.15 },
] as const;

const COUPON = "ZHURR30";
const inr = (n: number) => "₹ " + Math.round(n).toLocaleString("en-IN");

export default function BookingForm({ defaultPest }: { defaultPest?: PestSlug }) {
  const [mode, setMode] = useState<Mode>("residential");
  const [premise, setPremise] = useState(premises.residential[1]);
  const [pest, setPest] = useState<PestSlug>(defaultPest ?? "cockroach-control");
  const [sqft, setSqft] = useState("");
  const [freq, setFreq] = useState<(typeof frequencies)[number]["id"]>("once");
  const [stype, setStype] = useState<(typeof serviceTypes)[number]["id"]>("standard");
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState<"morning" | "evening">("morning");
  const [pincode, setPincode] = useState("");
  const [pinStatus, setPinStatus] = useState<null | "ok" | "bad">(null);
  const [coupon, setCoupon] = useState(true);
  const [booked, setBooked] = useState(false);
  const [error, setError] = useState("");

  const area = Number(sqft);
  const validArea = area >= 200;

  const price = useMemo(() => {
    if (!validArea) return null;
    const s = services.find((x) => x.slug === pest)!;
    const f = frequencies.find((x) => x.id === freq)!;
    const t = serviceTypes.find((x) => x.id === stype)!;
    const perVisit = Math.max(s.minPrice, s.ratePerSqft * area) * t.mult * (mode === "commercial" ? 1.2 : 1);
    const gross = perVisit * f.visits;
    const afterPlan = gross * (1 - f.discount);
    const total = coupon ? afterPlan * 0.7 : afterPlan;
    return { gross, total, saved: gross - total };
  }, [validArea, pest, freq, stype, area, mode, coupon]);

  const today = new Date().toISOString().split("T")[0];

  function switchMode(m: Mode) {
    setMode(m);
    setPremise(premises[m][0]);
  }

  function checkPin() {
    setPinStatus(/^[1-9]\d{5}$/.test(pincode) ? "ok" : "bad");
  }

  function book(e: React.FormEvent) {
    e.preventDefault();
    if (!validArea) return setError("Enter a premise size of at least 200 sq ft.");
    if (!date) return setError("Pick a date for your visit.");
    setError("");
    setBooked(true);
  }

  if (booked && price) {
    const s = services.find((x) => x.slug === pest)!;
    return (
      <div className="animate-fade-up rounded-[28px] border border-beige-300 bg-beige-50 p-8 text-center shadow-2xl shadow-forest-950/30">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-forest-700 text-beige-50">
          <Check className="h-8 w-8" />
        </div>
        <h3 className="mt-5 font-display text-3xl text-forest-900">You&apos;re booked in.</h3>
        <p className="mt-2 text-sm text-forest-900/70">
          {s.name} · {premise} · {area.toLocaleString("en-IN")} sq ft
          <br />
          {new Date(date).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })},{" "}
          {slot === "morning" ? "9:30 AM – 2:30 PM" : "2:30 PM – 6:30 PM"}
        </p>
        <p className="mt-4 font-display text-4xl text-forest-700">{inr(price.total)}</p>
        <p className="mt-1 text-xs text-forest-900/50">Demo booking — no request has been sent.</p>
        <button
          onClick={() => setBooked(false)}
          className="mt-6 rounded-full border border-forest-700 px-6 py-2.5 text-sm font-semibold text-forest-800 transition hover:bg-forest-700 hover:text-beige-50"
        >
          Make another booking
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={book}
      className="relative rounded-[28px] border border-beige-300 bg-beige-50 p-6 shadow-2xl shadow-forest-950/30 sm:p-7"
    >
      {/* Mode toggle */}
      <div className="relative grid grid-cols-2 rounded-full bg-beige-200 p-1 text-sm font-semibold">
        <span
          className={`absolute inset-y-1 w-[calc(50%-4px)] rounded-full bg-forest-700 shadow transition-transform duration-300 ${
            mode === "commercial" ? "translate-x-full" : "translate-x-0"
          }`}
          style={{ left: 4 }}
        />
        {(["residential", "commercial"] as Mode[]).map((m) => (
          <button
            type="button"
            key={m}
            onClick={() => switchMode(m)}
            className={`relative z-10 rounded-full py-2 capitalize transition-colors ${
              mode === m ? "text-beige-50" : "text-forest-800"
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <label className="col-span-2 sm:col-span-1">
          <span className="mb-1.5 block text-xs font-semibold text-forest-900/70">Premise type</span>
          <select className="field" value={premise} onChange={(e) => setPremise(e.target.value)}>
            {premises[mode].map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </label>
        <label className="col-span-2 sm:col-span-1">
          <span className="mb-1.5 block text-xs font-semibold text-forest-900/70">Pest type</span>
          <select className="field" value={pest} onChange={(e) => setPest(e.target.value as PestSlug)}>
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="mb-1.5 block text-xs font-semibold text-forest-900/70">Area (sq ft)</span>
          <input
            className="field"
            type="number"
            min={200}
            inputMode="numeric"
            placeholder="Min. 200"
            value={sqft}
            onChange={(e) => setSqft(e.target.value)}
          />
        </label>
        <label>
          <span className="mb-1.5 block text-xs font-semibold text-forest-900/70">Service type</span>
          <select className="field" value={stype} onChange={(e) => setStype(e.target.value as typeof stype)}>
            {serviceTypes.map((t) => (
              <option key={t.id} value={t.id}>
                {t.label}
              </option>
            ))}
          </select>
        </label>
        <label className="col-span-2">
          <span className="mb-1.5 block text-xs font-semibold text-forest-900/70">Frequency</span>
          <select className="field" value={freq} onChange={(e) => setFreq(e.target.value as typeof freq)}>
            {frequencies.map((f) => (
              <option key={f.id} value={f.id}>
                {f.label}
                {f.discount ? ` — save ${f.discount * 100}%` : ""}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="mb-1.5 block text-xs font-semibold text-forest-900/70">Date</span>
          <input suppressHydrationWarning className="field" type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
        <div>
          <span className="mb-1.5 block text-xs font-semibold text-forest-900/70">Time slot</span>
          <div className="grid grid-cols-2 gap-1.5">
            {([
              ["morning", Sun, "9:30–2:30"],
              ["evening", Sunset, "2:30–6:30"],
            ] as const).map(([id, Icon, time]) => (
              <button
                key={id}
                type="button"
                onClick={() => setSlot(id)}
                className={`flex flex-col items-center rounded-xl border px-1 py-1.5 text-[11px] leading-tight transition ${
                  slot === id
                    ? "border-forest-700 bg-forest-700 text-beige-50"
                    : "border-beige-300 bg-beige-50 text-forest-800 hover:border-forest-500"
                }`}
              >
                <Icon className="mb-0.5 h-3.5 w-3.5" />
                {time}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Serviceability */}
      <div className="mt-3 flex gap-2">
        <div className="relative flex-1">
          <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-forest-900/40" />
          <input
            className="field pl-9"
            placeholder="Pincode"
            maxLength={6}
            inputMode="numeric"
            value={pincode}
            onChange={(e) => {
              setPincode(e.target.value.replace(/\D/g, ""));
              setPinStatus(null);
            }}
          />
        </div>
        <button
          type="button"
          onClick={checkPin}
          className="shrink-0 rounded-xl border border-forest-700 px-3.5 text-xs font-semibold text-forest-800 transition hover:bg-forest-700 hover:text-beige-50"
        >
          Check serviceability
        </button>
      </div>
      {pinStatus && (
        <p className={`mt-1.5 text-xs ${pinStatus === "ok" ? "text-forest-600" : "text-red-700"}`}>
          {pinStatus === "ok" ? "✓ Great news — we serve your area." : "Please enter a valid 6-digit pincode."}
        </p>
      )}

      {/* Price */}
      <div className="mt-5 rounded-2xl bg-forest-900 p-4 text-beige-100">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="whitespace-nowrap text-[11px] uppercase tracking-[0.18em] text-beige-200/60">Estimated total</p>
            <p className="font-display text-3xl">
              {price ? inr(price.total) : "₹ —"}
              {price && price.saved > 0 && (
                <span className="ml-2 align-middle font-sans text-sm text-beige-200/50 line-through">{inr(price.gross)}</span>
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCoupon((c) => !c)}
            className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition ${
              coupon ? "bg-brass text-forest-950" : "bg-beige-100/10 text-beige-200"
            }`}
          >
            <Tag className="h-3.5 w-3.5" /> {COUPON} {coupon ? "applied" : "apply"}
          </button>
        </div>
        <p className="mt-1 text-xs text-beige-200/60">
          {price ? `You save ${inr(price.saved)} · incl. all visits` : "Enter your area to see pricing"}
        </p>
      </div>

      {error && <p className="mt-3 text-xs text-red-700">{error}</p>}

      <div className="mt-4 grid grid-cols-[1fr_auto] gap-2">
        <button
          type="submit"
          className="group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-forest-700 px-5 py-3.5 font-semibold text-beige-50 shadow-lg shadow-forest-700/30 transition hover:bg-forest-800"
        >
          <Sparkles className="h-4 w-4 transition group-hover:rotate-12" /> Book now
        </button>
        <a
          href={contact.phoneHref}
          className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-beige-300 px-4 py-3.5 text-sm sm:px-5 font-semibold text-forest-800 transition hover:border-forest-700"
        >
          <Phone className="h-4 w-4" /> Talk to agent
        </a>
      </div>
    </form>
  );
}
