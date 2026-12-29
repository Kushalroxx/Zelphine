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
        className="flex h-full flex-col"
      >
        <div className="relative mb-6 aspect-[5/3] w-full overflow-hidden rounded-xl bg-slate-100">
          <Image
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            src={post.mainImage?.asset?.url || "/placeholder.png"}
            alt={post.mainImage?.alt || post.title}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <div className="flex flex-1 flex-col">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
              {categoryLabel}
            </span>
            {formattedDate ? (
              <time
                dateTime={post.publishedAt ?? undefined}
                className="font-mono text-xs text-slate-400"
              >
                {formattedDate}
              </time>
            ) : null}
          </div>

          <h3 className="mb-3 line-clamp-2 text-xl font-bold leading-snug text-slate-900 transition-colors group-hover:text-blue-600">
            {post.title}
          </h3>

          <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-slate-500">
            {post.previewText}
          </p>

          <div className="mt-auto flex items-center border-t border-slate-100 pt-4 text-xs font-semibold text-slate-900 transition-colors group-hover:text-blue-600">
            Read Article{" "}
            <span className="ml-1 transition-transform group-hover:translate-x-1">
              →
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}