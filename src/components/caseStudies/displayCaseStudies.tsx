import { PortableText, SanityDocument } from "next-sanity";
import Link from "next/link";
import React from "react";
import Image from "next/image";
import logo from "../../../public/assets/logo.png";

export default function DisplayCaseStudies({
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

  const rawTitle = typeof post.title === "string" ? post.title : "";
  const colonIndex = rawTitle.indexOf(":");
  const titleMain =
    colonIndex > 0 ? rawTitle.slice(0, colonIndex).trim() : rawTitle;
  const titleSub =
    colonIndex > 0 ? rawTitle.slice(colonIndex + 1).trim() || null : null;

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
      <figure className="group my-12">
        <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
          <Image
            src={src}
            alt={value.alt || value.caption || rawTitle}
            width={width || 800}
            height={height || 450}
            sizes="(max-width: 768px) 100vw, 768px"
            loading="lazy"
            className="w-full object-cover"
          />
        </div>
        {value.caption && (
          <figcaption className="mt-3 text-center font-mono text-xs uppercase tracking-wider text-slate-400">
            [FIG: {value.caption}]
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <main className="container mx-auto flex min-h-screen max-w-5xl flex-col gap-10 px-4 py-20 selection:bg-blue-100 selection:text-blue-900 md:px-6 md:py-24">
      {/* Navigation - Uppercase Tech Style */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <Link
          href="/case-studies"
          className="group flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400 transition-colors hover:text-slate-900"
        >
          <span
            aria-hidden="true"
            className="transition-transform group-hover:-translate-x-1"
          >
            ←
          </span>
          All Case Studies
        </Link>
      </div>

      {/* Header - Massive & Bold */}
      <header className="flex flex-col gap-4 md:gap-8">
        <h1 className="flex flex-col gap-3 md:gap-5">
          <span className="text-3xl font-extrabold leading-[0.95] tracking-tight text-slate-900 md:text-4xl lg:text-5xl">
            {titleMain}
            {titleSub ? ":" : ""}
          </span>
          {titleSub && (
            <span className="text-base font-semibold leading-snug text-slate-700 md:text-xl lg:text-2xl">
              {titleSub}
            </span>
          )}
        </h1>

        {/* Metadata Bar - "Blueprint" Style */}
        <div className="flex flex-wrap items-center gap-6 border-y border-slate-100 py-6 text-sm text-slate-500">
          <Link
            href="/about"
            className="flex items-center gap-3 border-r border-slate-100 pr-6 transition-colors hover:text-purple-600"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded">
              <Image src={logo} className="w-7" alt="Zelphine Logo" />
            </div>
            <div className="flex flex-col">
              <span className="mb-1 font-mono text-[10px] uppercase leading-none text-slate-400">
                Engineered By
              </span>
              <span className="font-bold leading-none text-slate-900">
                Zelphine Team
              </span>
            </div>
          </Link>

          {validDate && (
            <div className="flex flex-col">
              <span className="mb-1 font-mono text-[10px] uppercase leading-none text-slate-400">
                Delivered
              </span>
              <time
                dateTime={post.publishedAt}
                className="font-medium leading-none text-slate-900"
              >
                {validDate.toLocaleDateString("en-US", {
                  month: "short",
                  year: "numeric",
                  timeZone: "UTC",
                })}
              </time>
            </div>
          )}

          <div className="flex flex-col">
            <span className="mb-1 font-mono text-[10px] uppercase leading-none text-slate-400">
              Est. Read
            </span>
            <span className="font-medium leading-none text-slate-900">
              {readTime}
            </span>
          </div>
        </div>
      </header>

      {/* Hero Image - Sharp Corners */}
      {postImageUrl && (
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-slate-200 shadow-sm md:aspect-[21/9]">
          <Image
            src={postImageUrl}
            alt={rawTitle}
            fill
            sizes="(max-width: 1024px) 100vw, 976px"
            className="object-cover"
            priority
          />
        </div>
      )}

      {/* Content - High Contrast & Readable */}
      <div className="mx-auto w-full max-w-3xl">
        <article className="prose prose-lg prose-slate max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-slate-900 prose-h1:text-4xl prose-h2:mb-6 prose-h2:mt-16 prose-h2:text-3xl prose-p:text-lg prose-p:font-light prose-p:leading-8 prose-p:text-slate-600 prose-a:font-medium prose-a:text-purple-600 prose-a:no-underline hover:prose-a:text-purple-700 hover:prose-a:underline prose-strong:font-extrabold prose-strong:text-slate-900 prose-code:rounded prose-code:bg-blue-50 prose-code:px-1.5 prose-code:py-0.5 prose-code:font-mono prose-code:text-sm prose-code:font-medium prose-code:text-blue-600 prose-code:before:content-none prose-code:after:content-none prose-pre:bg-slate-900 prose-pre:text-slate-100 [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_pre_code]:text-inherit prose-blockquote:border-l-2 prose-blockquote:border-slate-900 prose-blockquote:pl-6 prose-blockquote:font-medium prose-blockquote:italic prose-blockquote:text-slate-800 prose-li:text-slate-600 prose-li:marker:text-slate-900">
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

        {/* CTA - Dark & Serious */}
        <div className="mt-24">
          <div className="relative overflow-hidden rounded-2xl bg-slate-900 px-8 py-8 text-center shadow-2xl md:py-16">
            <div className="relative z-10 flex flex-col items-center gap-5 md:gap-8">
              <h2 className="max-w-lg text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Ready to engineer your{" "}
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  next big win?
                </span>
              </h2>
              <p className="mx-auto max-w-xl text-base font-light text-slate-400 md:text-lg">
                We use the same engineering rigor from this project to build
                your platform.
              </p>
              <div className="mt-2 flex flex-col items-center gap-4 sm:flex-row">
                <Link
                  href="/contactus"
                  className="w-full transform rounded-full bg-white px-8 py-3 text-xs font-bold text-slate-900 shadow-lg transition-all hover:-translate-y-1 hover:bg-blue-50 focus-visible:outline-2 sm:w-auto md:text-sm"
                >
                  Discuss Your Project
                </Link>
                <Link
                  href="/services"
                  className="text-[10px] font-bold uppercase tracking-widest text-slate-300 transition-colors hover:text-white md:text-sm"
                >
                  View Services →
                </Link>
                <Link
                  href="/case-studies"
                  className="text-[10px] font-bold uppercase tracking-widest text-slate-400 transition-colors hover:text-white md:text-sm"
                >
                  All Case Studies →
                </Link>
              </div>
            </div>

            {/* Grid Background Effect */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "linear-gradient(#4f46e5 1px, transparent 1px), linear-gradient(to right, #4f46e5 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
          </div>
        </div>
      </div>
    </main>
  );
}