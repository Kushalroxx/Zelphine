"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";

export type BlogCardPost = {
  _id: string;
  title: string;
  slug: { current: string };
  publishedAt: string | null;
  previewText: string;
  mainImage?: {
    alt?: string;
    asset?: { url?: string };
  };
  categories?: Array<{ title?: string; slug?: { current?: string } }>;
};

export default function BlogCard({
  post,
  i,
}: {
  post: BlogCardPost;
  i: number;
}) {
  const categoryLabel = post.categories?.[0]?.title ?? "Engineering";
  const formattedDate = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      })
    : null;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ delay: Math.min(i * 0.05, 0.25), duration: 0.35 }}
      className="group flex h-full cursor-pointer flex-col"
    >
      <Link
        href={`/insights/${post.slug.current}`}
        className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors duration-300 hover:border-primary"
      >
        <div className="relative aspect-[5/3] w-full overflow-hidden border-b border-border bg-muted">
          <Image
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            src={post.mainImage?.asset?.url || "/placeholder.png"}
            alt={post.mainImage?.alt || post.title}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <div className="flex flex-1 flex-col p-5 md:p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-primary">
              {categoryLabel}
            </span>
            {formattedDate ? (
              <time
                dateTime={post.publishedAt ?? undefined}
                className="font-mono text-[10px] text-muted-foreground"
              >
                {formattedDate}
              </time>
            ) : null}
          </div>

          <h3 className="mb-3 line-clamp-2 text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-primary md:text-xl">
            {post.title}
          </h3>

          <p className="mb-5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {post.previewText}
          </p>

          <div className="mt-auto flex items-center border-t border-border/20 pt-4 font-mono text-xs font-bold text-foreground transition-colors group-hover:text-primary">
            Read Article{" "}
            <span className="ml-1.5 transition-transform group-hover:translate-x-1" aria-hidden="true">
              →
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}