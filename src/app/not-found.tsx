import Link from "next/link";
import { Bug } from "lucide-react";

export default function NotFound() {
  return (
    <section className="grain relative flex min-h-[70vh] items-center overflow-hidden bg-forest-800 text-beige-100">
      <div className="scales absolute inset-0 opacity-30" />
      <div className="container-z relative text-center">
        <Bug className="mx-auto h-14 w-14 animate-float text-brass-light" />
        <p className="mt-6 font-display text-[9rem] leading-none font-medium text-beige-100/90">404</p>
        <h1 className="font-display text-3xl">
          This page has been <em className="text-brass-light">exterminated.</em>
        </h1>
        <p className="mt-3 text-beige-200/70">Or perhaps it never existed. Either way, nothing is crawling here.</p>
        <Link href="/" className="mt-8 inline-block rounded-full bg-beige-100 px-7 py-3.5 font-semibold text-forest-900 hover:bg-brass-light">
          Back to home
        </Link>
      </div>
    </section>
  );
}
