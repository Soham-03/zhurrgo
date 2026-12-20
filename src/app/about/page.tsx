import type { Metadata } from "next";
import { Leaf, HeartHandshake, GraduationCap, Eye } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import StatsBand from "@/components/StatsBand";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "About us",
  description: "The story and values behind Zhurrgo pest control.",
};

const values = [
  { icon: Leaf, title: "Gentle by default", body: "We pick the lowest-toxicity method that will actually work, and use as little of it as possible." },
  { icon: Eye, title: "Show, don't spray", body: "Technicians explain what they found and why — no mystery chemicals, no scare tactics." },
  { icon: GraduationCap, title: "Trained, not just hired", body: "Every technician completes classroom and field training before their first solo visit." },
  { icon: HeartHandshake, title: "Warranty, not excuses", body: "If the job isn't done, we come back. That promise is printed on every invoice." },
];

const timeline = [
  { year: "2019", text: "Zhurrgo starts with two technicians and a scooter in Mumbai." },
  { year: "2021", text: "Herbal, odourless treatment line launched for families with infants." },
  { year: "2023", text: "Business division opens for restaurants and hospitality." },
  { year: "2026", text: "Serving homes and businesses across 18 cities." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "About" }]}
        title="Quiet work for"
        accent="loud problems."
        body="Zhurrgo began with a simple idea: pest control shouldn't mean a smelly house, an emptied kitchen and a hope that it worked."
      />
      <div className="pt-12">
        <StatsBand />
      </div>

      <section className="py-24">
        <div className="container-z grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Our story" title="Built by people who" accent="hated the old way." />
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-forest-900/70">
              <p>
                We grew tired of treatments that drove families out of their homes for a day, only for roaches to return
                a month later. So we rebuilt the process around inspection first, precise application second, and
                prevention always.
              </p>
              <p>
                Today, Zhurrgo technicians use gel baits, targeted injections and proofing — methods that solve the root
                cause instead of masking the symptoms.
              </p>
            </div>
          </div>
          <ol className="relative space-y-8 border-l border-forest-700/20 pl-8">
            {timeline.map((t) => (
              <li key={t.year} className="relative">
                <span className="absolute -left-[41px] top-1 h-4 w-4 rounded-full border-4 border-beige-100 bg-forest-700" />
                <p className="font-display text-3xl text-forest-700">{t.year}</p>
                <p className="mt-1 text-forest-900/70">{t.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-beige-200/60 py-24">
        <div className="container-z">
          <SectionHeading center eyebrow="What we stand for" title="Four promises," accent="every visit." />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="rounded-3xl border border-beige-300 bg-beige-50 p-7">
                <v.icon className="h-7 w-7 text-forest-600" />
                <h3 className="mt-5 font-display text-2xl">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-forest-900/65">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
