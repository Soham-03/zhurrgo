import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { posts, getPost } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  return p ? { title: p.title, description: p.excerpt } : {};
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <>
      <PageHero crumbs={[{ href: "/blog", label: "Blog" }, { label: post.category }]} title={post.title}>
        <p className="mt-5 text-sm text-beige-200/60">
          {post.date} · {post.readTime}
        </p>
      </PageHero>
      <article className="container-z max-w-3xl py-16">
        <p className="font-display text-2xl leading-snug text-forest-800">{post.excerpt}</p>
        <div className="mt-8 space-y-6 text-lg leading-relaxed text-forest-900/75">
          {post.body.map((para, i) => (
            <p key={i} className={i === 0 ? "first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-forest-700" : ""}>
              {para}
            </p>
          ))}
        </div>
        <Link href="/blog" className="mt-12 inline-flex items-center gap-2 font-semibold text-forest-700">
          <ArrowLeft className="h-4 w-4" /> Back to all articles
        </Link>
      </article>
      <CtaBand />
    </>
  );
}
