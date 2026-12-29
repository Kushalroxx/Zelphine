import { groq, type SanityDocument } from "next-sanity";
import imageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";
import { client } from "@/lib/sanityClient";
import DisplayBlog from "@/components/blogs/displayBlog";
import { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";

const SITE_URL = "https://zelphine.com";
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;

const POST_QUERY = groq`
  *[_type == "post" && slug.current == $slug][0] {
    _id,
    title,
    publishedAt,
    "excerpt": array::join(string::split((pt::text(body)), "")[0..200], "") + "...",
    image,
    categories[]->{title, slug},
    body[] {
      _key,
      _type,
      ...,
      _type == "image" => {
        "alt": asset->alt,
        "hotspot": hotspot,
        "crop": crop,
        "asset": asset->{
          _id,
          url,
          "metadata": metadata.dimensions
        }
      }
    }
  }
`;

const options = { next: { revalidate: 86400 } };

function isCaseStudyPost(post: SanityDocument): boolean {
  return (
    Array.isArray(post.categories) &&
    post.categories.some(
      (cat: { title?: string } | null) => cat?.title === "Case Study"
    )
  );
}

function getDescription(post: SanityDocument): string {
  const raw =
    typeof post.excerpt === "string"
      ? post.excerpt.replace(/\s+/g, " ").trim()
      : "";

  if (raw && raw !== "...") {
    return raw;
  }

  return `${post.title} — engineering insights covering software architecture, AI, backend systems, scalable applications, and modern web development.`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const { projectId, dataset } = client.config();

  const urlFor = (source: SanityImageSource) =>
    projectId && dataset
      ? imageUrlBuilder({ projectId, dataset }).image(source)
      : null;

  const post = await client.fetch<SanityDocument>(
    POST_QUERY,
    { slug },
    options
  );

  if (!post) {
    return {
      title: "Article Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  if (isCaseStudyPost(post)) {
    return {
      alternates: {
        canonical: `${SITE_URL}/case-studies/${slug}`,
      },
      robots: {
        index: false,
        follow: true,
      },
    };
  }

  const canonicalUrl = `${SITE_URL}/insights/${slug}`;
  const description = getDescription(post);

  const ogImageUrl = post.image
    ? urlFor(post.image)?.width(1200).height(630).fit("crop").url()
    : DEFAULT_OG_IMAGE;

  return {
    title: post.title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    authors: [
      {
        name: "Zelphine",
        url: SITE_URL,
      },
    ],
    creator: "Zelphine",
    publisher: "Zelphine",
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      type: "article",
      url: canonicalUrl,
      siteName: "Zelphine",
      title: `${post.title} | Software Engineering Blog`,
      description,
      publishedTime: post.publishedAt,
      authors: [SITE_URL],
      images: [
        {
          url: ogImageUrl || DEFAULT_OG_IMAGE,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | Zelphine`,
      description,
      images: [ogImageUrl || DEFAULT_OG_IMAGE],
    },
  };
}

export default async function page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { projectId, dataset } = client.config();
  const urlFor = (source: SanityImageSource) =>
    projectId && dataset
      ? imageUrlBuilder({ projectId, dataset }).image(source)
      : null;

  const post = await client.fetch<SanityDocument>(POST_QUERY, { slug }, options);
  if (!post) {
    notFound();
  }

  if (isCaseStudyPost(post)) {
    permanentRedirect(`/case-studies/${slug}`);
  }

  const postImageUrl = post.image
    ? urlFor(post.image)?.width(550).height(310).url()
    : null;

  const canonicalUrl = `${SITE_URL}/insights/${slug}`;
  const description = getDescription(post);
  const schemaImageUrl = post.image
    ? urlFor(post.image)?.width(1200).height(630).fit("crop").url()
    : DEFAULT_OG_IMAGE;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${canonicalUrl}#article`,
        headline: post.title,
        description,
        image: [schemaImageUrl || DEFAULT_OG_IMAGE],
        ...(post.publishedAt ? { datePublished: post.publishedAt } : {}),
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": canonicalUrl,
        },
        author: {
          "@type": "Organization",
          name: "Zelphine",
          url: SITE_URL,
        },
        publisher: {
          "@type": "Organization",
          name: "Zelphine",
          url: SITE_URL,
          logo: {
            "@type": "ImageObject",
            url: `${SITE_URL}/assets/logo.png`,
          },
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Insights",
            item: `${SITE_URL}/insights`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
        type="application/ld+json"
      />
      <DisplayBlog post={post} urlFor={urlFor} postImageUrl={postImageUrl} />
    </>
  );
}