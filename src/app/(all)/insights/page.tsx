import { type SanityDocument } from "next-sanity";
import { client } from "@/lib/sanityClient";
import AllBlogs from "@/components/blogs/allBlogs";
import { Metadata } from "next";

const POSTS_PER_PAGE = 12;

type BlogPostCard = {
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

function parsePage(raw?: string): number {
  const parsed = Number(raw);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : 1;
}

function parseCategory(raw?: string): string | null {
  const trimmed = raw?.trim();
  return !trimmed || trimmed === "all" ? null : trimmed;
}

function formatCategoryName(slug: string): string | null {
  const words = slug.split("-").filter(Boolean);
  if (words.length === 0) return null;
  return words.map((word) => word[0].toUpperCase() + word.slice(1)).join(" ");
}

function buildExcerpt(post: SanityDocument): string {
  if (typeof post.excerpt === "string" && post.excerpt.trim()) {
    return post.excerpt.trim();
  }

  const raw =
    typeof post.bodyPreview === "string"
      ? post.bodyPreview.replace(/\s+/g, " ").trim()
      : "";

  if (!raw) {
    return "Read our latest engineering notes on software architecture, AI systems, and production web development.";
  }

  const maxChars = 180;
  if (raw.length <= maxChars) return raw;

  const sliced = raw.slice(0, maxChars);
  const lastSpace = sliced.lastIndexOf(" ");
  return `${(lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced).trimEnd()}…`;
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; page?: string }>;
}): Promise<Metadata> {
  const resolved = await searchParams;
  const category = parseCategory(resolved.category);
  const page = parsePage(resolved.page);
  const categoryName = category ? formatCategoryName(category) : null;

  // Omit "| Zelphine" here so parent layout title.template appends it once
  const baseTitle = categoryName
    ? `${categoryName} Articles | Software Engineering Blog`
    : "Software Engineering Blog | AI, Next.js, SaaS & System Design";

  const socialTitle = `${baseTitle} | Zelphine`;

  const description = categoryName
    ? `Explore ${categoryName.toLowerCase()} articles covering software architecture, AI systems, backend engineering, scalable applications, and production development practices.`
    : "Read in-depth articles on software engineering, AI applications, system architecture, Next.js, backend development, SaaS engineering, performance optimization, and scalable software design.";

  const canonical =
    page > 1
      ? `https://zelphine.com/insights?page=${page}`
      : "https://zelphine.com/insights";

  return {
    title: baseTitle,
    description,
    alternates: {
      canonical,
    },
    robots: {
      // Avoid indexing thin or arbitrary ?category= filter combinations
      index: !category,
      follow: true,
    },
    openGraph: {
      type: "website",
      url: canonical,
      siteName: "Zelphine",
      title: socialTitle,
      description,
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: categoryName
            ? `${categoryName} Articles`
            : "Software Engineering Blog by Zelphine",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: ["/og-image.png"],
    },
  };
}

// Fetch only the first ~221 chars of body text instead of the whole article
const POSTS_QUERY = `{
  "posts": *[
    _type == "post"
    && defined(slug.current)
    && ($category == null || $category in categories[]->slug.current)
    && (!defined(categories) || !("Case Study" in categories[]->title))
  ] | order(publishedAt desc) [$start...$end] {
    _id,
    title,
    slug,
    publishedAt,
    excerpt,
    "bodyPreview": array::join(string::split((pt::text(body)), "")[0..220], ""),
    mainImage {
      alt,
      asset->{ url }
    },
    categories[]->{title, slug}
  },
  "totalCount": count(*[
    _type == "post"
    && defined(slug.current)
    && ($category == null || $category in categories[]->slug.current)
    && (!defined(categories) || !("Case Study" in categories[]->title))
  ]),
  "categories": *[_type == "category" && title != "Case Study"] {
    _id, title, slug
  }
}`;

const options = { next: { revalidate: 86400 } };

export default async function IndexPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; category?: string }>;
}) {
  const resolvedParams = await searchParams;
  const page = parsePage(resolvedParams.page);
  const category = parseCategory(resolvedParams.category);

  const start = (page - 1) * POSTS_PER_PAGE;
  const end = page * POSTS_PER_PAGE;

  const { posts, totalCount, categories } = await client.fetch<{
    posts: SanityDocument[];
    totalCount: number;
    categories: SanityDocument[];
  }>(POSTS_QUERY, { start, end, category }, options);

  // Strip raw bodyPreview before sending across the Server -> Client boundary
  const cardPosts: BlogPostCard[] = posts.map((post) => ({
    _id: post._id,
    title: post.title,
    slug: post.slug,
    publishedAt: post.publishedAt ?? null,
    previewText: buildExcerpt(post),
    mainImage: post.mainImage,
    categories: post.categories,
  }));

  const allCategories: { title: string; slug: string }[] = [
    { title: "All", slug: "" },
  ];
  categories.forEach((cat) => {
    const slugValue =
      typeof cat.slug === "string" ? cat.slug : cat.slug?.current;
    if (cat.title && slugValue) {
      allCategories.push({ title: cat.title, slug: slugValue });
    }
  });

  const INSIGHTS_JSON_LD = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": "https://zelphine.com/insights#blog",
        url: "https://zelphine.com/insights",
        name: "Zelphine Engineering Insights",
        publisher: { "@id": "https://zelphine.com/#organization" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://zelphine.com/insights#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://zelphine.com" },
          { "@type": "ListItem", position: 2, name: "Insights", item: "https://zelphine.com/insights" },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(INSIGHTS_JSON_LD).replace(/</g, "\\u003c"),
        }}
      />
      <AllBlogs
        posts={cardPosts}
        categories={allCategories}
        totalCount={Math.ceil(totalCount / POSTS_PER_PAGE)}
        page={page}
        activeCategory={category}
      />
    </>
  );
}