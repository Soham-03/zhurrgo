import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { contact } from "@/lib/data";

export default function CtaBand({
  title = "Ready for a pest-free home?",
  body = "Book in under a minute. A technician arrives in your chosen slot, and the warranty starts the same day.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="container-z py-20">
      <div className="grain relative overflow-hidden rounded-[36px] bg-forest-700 px-8 py-14 text-beige-50 sm:px-14">
        <div className="scales absolute inset-0 opacity-50 [mask-image:radial-gradient(circle_at_80%_50%,black,transparent_60%)]" />
        <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-brass/25 blur-3xl" />
        <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <h2 className="font-display text-4xl leading-tight font-medium sm:text-5xl">{title}</h2>
            <p className="mt-3 text-beige-200/80">{body}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/#book"
              className="group inline-flex items-center gap-2 rounded-full bg-beige-100 px-7 py-4 font-semibold text-forest-900 transition hover:bg-brass-light"
            >
              Book a visit <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
            <a
              href={contact.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-beige-100/30 px-7 py-4 font-semibold transition hover:bg-beige-100/10"
            >
              <Phone className="h-4 w-4" /> {contact.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
