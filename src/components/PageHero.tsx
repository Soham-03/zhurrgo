import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function PageHero({
  crumbs,
  title,
  accent,
  body,
  children,
}: {
  crumbs: { href?: string; label: string }[];
  title: string;
  accent?: string;
  body?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="grain relative overflow-hidden bg-forest-800 text-beige-100">
      <div className="scales absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
      <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-forest-500/30 blur-3xl" />
      <div className="container-z relative py-16 sm:py-20">
        <nav className="flex flex-wrap items-center gap-1 text-xs text-beige-200/60" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-beige-50">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-1">
              <ChevronRight className="h-3 w-3" />
              {c.href ? (
                <Link href={c.href} className="hover:text-beige-50">{c.label}</Link>
              ) : (
                <span className="text-beige-100">{c.label}</span>
              )}
            </span>
          ))}
        </nav>
        <h1 className="mt-6 max-w-3xl animate-fade-up font-display text-5xl leading-[1] font-medium tracking-tight sm:text-6xl">
          {title} {accent && <em className="font-normal text-brass-light">{accent}</em>}
        </h1>
        {body && <p className="mt-5 max-w-2xl text-lg text-beige-200/75">{body}</p>}
        {children}
      </div>
    </section>
  );
}
