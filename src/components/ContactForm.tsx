"use client";

import { useState } from "react";
import { Check, Send } from "lucide-react";
import { services } from "@/lib/data";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent)
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-[28px] border border-beige-300 bg-beige-50 p-10 text-center">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-forest-700 text-beige-50">
          <Check className="h-7 w-7" />
        </span>
        <h3 className="mt-5 font-display text-3xl">Message received.</h3>
        <p className="mt-2 text-forest-900/65">This is a demo form — hook it up to your backend or email service.</p>
        <button onClick={() => setSent(false)} className="mt-6 text-sm font-semibold text-forest-700 underline underline-offset-4">
          Send another
        </button>
      </div>
    );

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="grid gap-4 rounded-[28px] border border-beige-300 bg-beige-50 p-7 sm:grid-cols-2 sm:p-9"
    >
      <label>
        <span className="mb-1.5 block text-xs font-semibold text-forest-900/70">Full name</span>
        <input required className="field" placeholder="Your name" />
      </label>
      <label>
        <span className="mb-1.5 block text-xs font-semibold text-forest-900/70">Phone</span>
        <input required className="field" type="tel" placeholder="10-digit mobile" />
      </label>
      <label className="sm:col-span-2">
        <span className="mb-1.5 block text-xs font-semibold text-forest-900/70">Email</span>
        <input className="field" type="email" placeholder="you@example.com" />
      </label>
      <label className="sm:col-span-2">
        <span className="mb-1.5 block text-xs font-semibold text-forest-900/70">What&apos;s bugging you?</span>
        <select className="field">
          {services.map((s) => (
            <option key={s.slug}>{s.name}</option>
          ))}
          <option>Something else</option>
        </select>
      </label>
      <label className="sm:col-span-2">
        <span className="mb-1.5 block text-xs font-semibold text-forest-900/70">Message</span>
        <textarea className="field min-h-32 resize-y" placeholder="Tell us where you're seeing pests and for how long." />
      </label>
      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 rounded-full bg-forest-700 px-6 py-3.5 font-semibold text-beige-50 transition hover:bg-forest-800 sm:col-span-2"
      >
        <Send className="h-4 w-4" /> Send message
      </button>
    </form>
  );
}
