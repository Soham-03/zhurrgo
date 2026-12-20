import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import { posts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Blog",
  description: "Practical guides on preventing and dealing with household pests.",
};

export default function BlogPage() {
  const [featured, ...rest] = posts;
  return (
    <>
      <PageHero crumbs={[{ label: "Blog" }]} title="Field notes from" accent="the frontline." body="Practical, no-nonsense advice on keeping pests out of your home." />
      <section className="py-20">
        <div className="container-z space-y-6">
          <Link
            href={`/blog/${featured.slug}`}
            className="group grid overflow-hidden rounded-[32px] border border-beige-300 bg-beige-50 transition hover:border-forest-600 md:grid-cols-2"
          >
            <div className="grain scales relative min-h-64 bg-forest-700">
              <span className="absolute bottom-6 left-6 font-display text-7xl text-beige-100/15 italic">{featured.category}</span>
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-10">
              <span className="eyebrow text-forest-600">Featured · {featured.category}</span>
              <h2 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">{featured.title}</h2>
              <p className="mt-3 text-forest-900/65">{featured.excerpt}</p>
              <p className="mt-6 text-sm text-forest-900/50">
                {featured.date} · {featured.readTime}
              </p>
            </div>
          </Link>
          <div className="grid gap-6 md:grid-cols-2">
            {rest.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="group flex flex-col rounded-[28px] border border-beige-300 bg-beige-50 p-8 transition hover:-translate-y-1 hover:border-forest-600"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-forest-700/10 px-3 py-1 text-xs font-semibold text-forest-700">{p.category}</span>
                  <ArrowUpRight className="h-5 w-5 text-forest-700 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <h3 className="mt-6 font-display text-2xl leading-snug">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm text-forest-900/65">{p.excerpt}</p>
                <p className="mt-6 text-xs text-forest-900/50">
                  {p.date} · {p.readTime}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
