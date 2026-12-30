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
          className="group flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-primary"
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
          <span className="rounded-md border border-primary/25 bg-primary/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-primary md:text-xs">
            {categoryTitle}
          </span>
        )}
      </div>

      <header className="flex flex-col gap-6">
        <h1 className="text-4xl font-black leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
          {post.title}
        </h1>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-border/20 pb-8 text-sm text-muted-foreground">
          <Link
            href="/about"
            className="flex items-center gap-2 transition-colors hover:text-primary"
          >
            <Image src={logo} className="w-6" alt="Zelphine Logo" />
            <span className="font-semibold text-foreground">Zelphine Team</span>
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
        <article className="prose prose-lg prose-slate max-w-none prose-headings:font-bold prose-headings:text-foreground prose-h2:mb-6 prose-h2:mt-12 prose-h2:text-3xl prose-p:mb-6 prose-p:leading-relaxed prose-p:text-foreground/85 prose-a:font-medium prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-strong:font-bold prose-strong:text-foreground prose-code:rounded prose-code:bg-primary/10 prose-code:px-1 prose-code:font-medium prose-code:text-primary prose-blockquote:rounded-r-lg prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:bg-muted prose-blockquote:px-6 prose-blockquote:py-4 prose-blockquote:italic prose-li:text-foreground/85 prose-li:marker:text-primary">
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
          <div className="relative overflow-hidden rounded-2xl border border-border bg-foreground px-6 py-12 text-center sm:px-12 sm:py-16">
            <div className="relative z-10 flex flex-col gap-4 md:items-center md:gap-6">
              <h2 className="text-3xl font-black tracking-tight text-background sm:text-4xl">
                Build software, <br />
                <span className="text-primary">
                  without the headache.
                </span>
              </h2>
              <p className="mx-auto max-w-xl text-base text-background/75 md:text-lg">
                We use the same engineering rigor from our internal labs to
                build your platform. Ready to start?
              </p>
              <div className="mt-2 flex flex-col gap-4 md:flex-row md:items-center">
                <Link
                  href="/contactus"
                  className="rounded-lg bg-primary px-8 py-3.5 text-xs font-bold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:text-sm"
                >
                  Start Your Project
                </Link>
                <Link
                  href="/case-studies"
                  className="text-xs font-semibold leading-6 text-background transition-colors hover:text-primary md:text-sm"
                >
                  Explore case studies <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href="/services"
                  className="text-xs font-semibold leading-6 text-background transition-colors hover:text-primary md:text-sm"
                >
                  View services <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}