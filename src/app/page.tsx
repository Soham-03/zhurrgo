import Link from "next/link";
import { Check, Leaf, ShieldCheck, Star, ArrowRight, MapPin } from "lucide-react";
import BookingForm from "@/components/BookingForm";
import StatsBand from "@/components/StatsBand";
import PestMarquee from "@/components/PestMarquee";
import ServiceCard from "@/components/ServiceCard";
import SectionHeading from "@/components/SectionHeading";
import PestQuiz from "@/components/PestQuiz";
import ProcessSteps from "@/components/ProcessSteps";
import Included from "@/components/Included";
import Testimonials from "@/components/Testimonials";
import FaqAccordion from "@/components/FaqAccordion";
import CtaBand from "@/components/CtaBand";
import { services, faqs, cities } from "@/lib/data";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="grain relative overflow-hidden bg-forest-800 pb-28 text-beige-100">
        <div className="scales absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_20%_30%,black,transparent_65%)]" />
        <div className="absolute -left-32 top-10 h-[28rem] w-[28rem] rounded-full bg-forest-500/30 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-brass/15 blur-3xl" />

        <div className="container-z relative grid items-center gap-14 pt-14 lg:grid-cols-12 lg:pt-20">
          <div className="lg:col-span-6">
            <span className="eyebrow animate-fade-up rounded-full border border-beige-100/15 bg-beige-100/5 px-4 py-2 text-beige-200">
              <Leaf className="h-3.5 w-3.5 text-brass-light" /> Residential pest control
            </span>
            <h1
              className="mt-6 animate-fade-up font-display text-[clamp(3rem,7vw,5.75rem)] leading-[0.95] font-medium tracking-tight"
              style={{ animationDelay: "80ms" }}
            >
              Reclaim every <em className="font-normal text-brass-light">corner</em> of your home.
            </h1>
            <p className="mt-6 max-w-lg animate-fade-up text-lg text-beige-200/80" style={{ animationDelay: "160ms" }}>
              Odourless, child-safe treatments for cockroaches, termites, bedbugs and more — done by trained technicians
              and backed by a warranty.
            </p>

            <ul className="mt-8 grid max-w-lg animate-fade-up gap-3 sm:grid-cols-2" style={{ animationDelay: "240ms" }}>
              {["No need to empty your kitchen", "Safe around kids & pets", "Slots 7 days a week", "Free re-treat in warranty"].map(
                (t) => (
                  <li key={t} className="flex items-center gap-2.5 text-sm text-beige-100">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-brass text-forest-950">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {t}
                  </li>
                )
              )}
            </ul>

            <div className="mt-10 flex flex-wrap items-center gap-6 animate-fade-up" style={{ animationDelay: "320ms" }}>
              <div className="flex -space-x-3">
                {["bg-beige-300", "bg-forest-400", "bg-brass", "bg-beige-200"].map((c, i) => (
                  <span
                    key={i}
                    className={`grid h-11 w-11 place-items-center rounded-full border-2 border-forest-800 ${c} font-display text-sm text-forest-900`}
                  >
                    {["A", "R", "S", "M"][i]}
                  </span>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-brass text-brass" />
                  ))}
                  <span className="ml-1 text-sm font-semibold">4.8</span>
                </div>
                <p className="text-xs text-beige-200/60">Average rating from verified homes</p>
              </div>
            </div>
          </div>

          <div id="book" className="relative scroll-mt-32 lg:col-span-6 lg:pl-6">
            <div className="absolute -right-4 -top-6 z-10 hidden animate-float rounded-2xl bg-brass px-4 py-3 text-forest-950 shadow-xl sm:block">
              <p className="text-[10px] font-bold uppercase tracking-widest">Festive offer</p>
              <p className="font-display text-2xl leading-none">30% off</p>
            </div>
            <BookingForm />
            <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-beige-200/60">
              <ShieldCheck className="h-3.5 w-3.5" /> No payment needed to book · Cancel anytime
            </p>
          </div>
        </div>
      </section>

      <StatsBand />

      <div className="mt-20">
        <PestMarquee />
      </div>

      {/* SERVICES */}
      <section className="py-24">
        <div className="container-z">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Our services"
              title="A specialist for"
              accent="every intruder."
              body="Each pest behaves differently, so each one gets its own method — not a one-size-fits-all spray."
            />
            <Link
              href="/services"
              className="group inline-flex shrink-0 items-center gap-2 font-semibold text-forest-700"
            >
              All services <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <ServiceCard key={s.slug} s={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* QUIZ */}
      <section className="pb-24">
        <div className="container-z grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="30-second check"
              title="Is it a few roaches, or"
              accent="a colony?"
              body="Answer three quick questions and we'll tell you how serious it is — and what usually fixes it."
            />
          </div>
          <div className="lg:col-span-7">
            <PestQuiz />
          </div>
        </div>
      </section>

      <ProcessSteps />
      <Included />
      <Testimonials />

      {/* CITIES */}
      <section className="py-24">
        <div className="container-z">
          <SectionHeading center eyebrow="Where we work" title="Serving homes across" accent="India." />
          <div className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-2.5">
            {cities.map((c) => (
              <span
                key={c}
                className="inline-flex items-center gap-1.5 rounded-full border border-beige-300 bg-beige-50 px-4 py-2 text-sm text-forest-800 transition hover:border-forest-600 hover:bg-forest-700 hover:text-beige-50"
              >
                <MapPin className="h-3.5 w-3.5" /> {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-28 bg-beige-200/60 py-24">
        <div className="container-z grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="FAQs"
              title="Clearing doubts."
              accent="Clearing pests."
              body="Can't find your answer? Our team is a call away."
            />
            <Link href="/contact" className="mt-6 inline-flex items-center gap-2 font-semibold text-forest-700">
              Ask us anything <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
