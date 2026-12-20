import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, Clock, ShieldCheck, IndianRupee, ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import BookingForm from "@/components/BookingForm";
import SectionHeading from "@/components/SectionHeading";
import FaqAccordion from "@/components/FaqAccordion";
import ServiceCard from "@/components/ServiceCard";
import CtaBand from "@/components/CtaBand";
import { serviceIcons } from "@/components/serviceIcons";
import { services, getService, faqs } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return { title: s.name, description: s.description };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const Icon = serviceIcons[s.slug];
  const others = services.filter((x) => x.slug !== s.slug).slice(0, 4);
  const facts = [
    { icon: IndianRupee, label: "Starting at", value: `₹${s.minPrice.toLocaleString("en-IN")}` },
    { icon: Clock, label: "Duration", value: s.duration },
    { icon: ShieldCheck, label: "Warranty", value: s.warranty },
  ];

  return (
    <>
      <PageHero
        crumbs={[{ href: "/services", label: "Services" }, { label: s.name }]}
        title={s.name.split(" ")[0]}
        accent={s.name.split(" ").slice(1).join(" ").toLowerCase()}
        body={s.tagline}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          {facts.map((f) => (
            <div key={f.label} className="flex items-center gap-3 rounded-2xl border border-beige-100/15 bg-beige-100/5 px-4 py-3">
              <f.icon className="h-5 w-5 text-brass-light" />
              <div>
                <p className="text-[11px] uppercase tracking-widest text-beige-200/55">{f.label}</p>
                <p className="text-sm font-semibold">{f.value}</p>
              </div>
            </div>
          ))}
        </div>
        <Icon className="pointer-events-none absolute -bottom-10 right-4 hidden h-72 w-72 text-beige-100/[0.06] lg:block" strokeWidth={1} />
      </PageHero>

      <section className="py-20">
        <div className="container-z grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="The treatment" title="How we handle" accent={s.short.toLowerCase() + "s."} body={s.description} />

            <div className="mt-10 rounded-3xl border border-brass/40 bg-brass/10 p-6">
              <p className="flex items-center gap-2 font-semibold text-forest-900">
                <AlertTriangle className="h-5 w-5 text-brass" /> Signs you need this
              </p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {s.signs.map((sign) => (
                  <li key={sign} className="flex gap-2.5 text-sm text-forest-900/75">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-forest-600" /> {sign}
                  </li>
                ))}
              </ul>
            </div>

            <ol className="mt-12 space-y-4">
              {s.treatment.map((t, i) => (
                <li key={t.title} className="flex gap-5 rounded-3xl border border-beige-300 bg-beige-50 p-6">
                  <span className="font-display text-4xl leading-none text-forest-300">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-display text-xl text-forest-900">{t.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-forest-900/65">{t.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <aside className="lg:col-span-5">
            <div id="book" className="scroll-mt-32 lg:sticky lg:top-32">
              <p className="mb-4 font-display text-2xl text-forest-900">Get an instant quote</p>
              <BookingForm defaultPest={s.slug} />
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-beige-200/60 py-20">
        <div className="container-z grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="FAQs" title="Good" accent="questions." />
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={faqs.slice(0, 4)} />
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-z">
          <div className="flex items-end justify-between gap-6">
            <SectionHeading eyebrow="Also bugging you?" title="Other" accent="services." />
            <Link href="/services" className="hidden items-center gap-2 font-semibold text-forest-700 sm:inline-flex">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <ServiceCard key={o.slug} s={o} index={services.indexOf(o)} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={`Say goodbye to ${s.short.toLowerCase()}s.`} />
    </>
  );
}
