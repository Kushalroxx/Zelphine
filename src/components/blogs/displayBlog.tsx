import { PortableText, SanityDocument } from "next-sanity";
import Link from "next/link";
import React from "react";
import Image from "next/image";
import logo from "../../../public/assets/logo.png";

export default function DisplayBlog({
  post,
  postImageUrl,
  urlFor,
}: {
  post: SanityDocument;
  postImageUrl: string | null | undefined;
  urlFor: (source: any) => any;
}) {
  const calculateReadTime = () => {
    if (!post?.body || !Array.isArray(post.body)) return "1 min read";

    const text = post.body
      .filter((block: any) => block._type === "block" && block.children)
      .map((block: any) =>
        block.children.map((child: any) => child.text ?? "").join(" ")
      )
      .join(" ")
      .trim();

    if (!text) return "1 min read";
    const wordCount = text.split(/\s+/).filter(Boolean).length;
    return `${Math.max(1, Math.ceil(wordCount / 200))} min read`;
  };

  const readTime = calculateReadTime();
  const categoryTitle = post.categories?.[0]?.title ?? null;
  const publishedDate = post.publishedAt ? new Date(post.publishedAt) : null;
  const validDate =
    publishedDate && !Number.isNaN(publishedDate.getTime())
      ? publishedDate
      : null;

  function SanityImageComponent({ value }: { value: any }) {
    if (!value?.asset?.url) {
      return null;
    }
    const width = value.asset.metadata?.width;
    const height = value.asset.metadata?.height;
    const src =
      urlFor(value)?.fit("max").auto("format").url() ?? value.asset.url;

    return (
      <figure className="my-10">
        <Image
          src={src}
          alt={value.alt || value.caption || post.title}
          width={width || 800}
          height={height || 450}
          sizes="(max-width: 768px) 100vw, 768px"
          loading="lazy"
          className="w-full rounded-xl object-cover shadow-sm"
        />
        {value.caption && (
          <figcaption className="mt-3 text-center text-sm italic text-gray-500">
            {value.caption}
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <main className="container mx-auto flex min-h-screen max-w-5xl flex-col gap-8 px-4 py-20 md:gap-10 md:px-6 md:py-24">
      <div className="flex items-start justify-between gap-3">
        <Link
          href="/insights"
          className="group flex items-center gap-2 text-sm font-medium text-gray-500 transition-colors hover:text-purple-600"
        >
          <span
            aria-hidden="true"
            className="transition-transform group-hover:-translate-x-1"
          >
            ←
          </span>
          Back to Insights
        </Link>
        {categoryTitle && (
          <span className="rounded-full border border-purple-100 bg-purple-50 px-3 py-1 text-[9px] font-medium text-purple-600 md:text-xs">
            {categoryTitle}
          </span>
        )}
      </div>

      <header className="flex flex-col gap-6">
        <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-gray-900 md:text-5xl lg:text-6xl">
          {post.title}
        </h1>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-gray-100 pb-8 text-sm text-gray-500">
          <Link
            href="/about"
            className="flex items-center gap-2 transition-colors hover:text-purple-600"
          >
            <Image src={logo} className="w-6" alt="Zelphine Logo" />
            <span className="font-medium text-gray-900">Zelphine Team</span>
          </Link>
          {validDate && (
            <>
              <span aria-hidden="true">•</span>
              <time dateTime={post.publishedAt}>
                {validDate.toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                  timeZone: "UTC",
                })}
              </time>
            </>
          )}
          <span aria-hidden="true">•</span>
          <span>{readTime}</span>
        </div>
      </header>

      {postImageUrl && (
        <div className="relative aspect-[21/9] w-full overflow-hidden rounded-2xl bg-gray-100 shadow-sm">
          <Image
            src={postImageUrl}
            alt={post.title}
            fill
            sizes="(max-width: 1024px) 100vw, 976px"
            className="object-cover"
            priority
          />
        </div>
      )}

      <div className="mx-auto w-full max-w-3xl">
        <article className="prose prose-lg prose-slate max-w-none prose-headings:font-bold prose-headings:text-gray-900 prose-h2:mb-6 prose-h2:mt-12 prose-h2:text-3xl prose-p:mb-6 prose-p:leading-relaxed prose-p:text-gray-700 prose-a:font-medium prose-a:text-purple-600 prose-a:no-underline hover:prose-a:text-purple-700 hover:prose-a:underline prose-strong:font-bold prose-strong:text-gray-900 prose-code:rounded prose-code:bg-purple-50 prose-code:px-1 prose-code:font-medium prose-code:text-purple-600 prose-blockquote:rounded-r-lg prose-blockquote:border-l-4 prose-blockquote:border-purple-500 prose-blockquote:bg-gray-50 prose-blockquote:px-6 prose-blockquote:py-4 prose-blockquote:italic prose-li:text-gray-700 prose-li:marker:text-purple-500">
          {Array.isArray(post.body) && (
            <PortableText
              value={post.body}
              components={{
                types: {
                  image: SanityImageComponent,
                },
              }}
            />
          )}
        </article>

        <div className="mt-20">
          <div className="relative overflow-hidden rounded-3xl bg-slate-900 px-6 py-12 text-center shadow-2xl sm:px-12 sm:py-16">
            <div className="relative z-10 flex flex-col gap-4 md:items-center md:gap-6">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Build software, <br />
                <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                  without the headache.
                </span>
              </h2>
              <p className="mx-auto max-w-xl text-base text-gray-300 md:text-lg">
                We use the same engineering rigor from our internal labs to
                build your platform. Ready to start?
              </p>
              <div className="mt-2 flex flex-col gap-4 md:flex-row md:items-center">
                <Link
                  href="/contactus"
                  className="transform rounded-full bg-white px-8 py-3.5 text-xs font-bold text-slate-900 shadow-sm transition-all hover:-translate-y-1 hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:text-sm"
                >
                  Start Your Project
                </Link>
                <Link
                  href="/case-studies"
                  className="text-xs font-semibold leading-6 text-white transition-colors hover:text-purple-300 md:text-sm"
                >
                  Explore case studies <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href="/services"
                  className="text-xs font-semibold leading-6 text-white transition-colors hover:text-purple-300 md:text-sm"
                >
                  View services <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            <div
              className="pointer-events-none absolute -top-24 left-0 z-0 transform-gpu blur-3xl"
              aria-hidden="true"
            >
              <div className="aspect-[1404/767] w-[87.75rem] bg-gradient-to-r from-[#80caff] to-[#4f46e5] opacity-20" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}