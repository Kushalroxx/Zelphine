import type { MetadataRoute } from "next";
import { groq } from "next-sanity";
import { client } from "@/sanity/lib/client";

const BASE_URL = "https://zelphine.com";

type SitemapEntryDoc = {
  slug: string;
  _updatedAt?: string | null;
};

const sitemapQuery = groq`{
  "caseStudies": *[
    _type == "post"
    && defined(slug.current)
    && "Case Study" in categories[]->title
  ] {
    "slug": slug.current,
    _updatedAt
  },
  "insights": *[
    _type == "post"
    && defined(slug.current)
    && (!defined(categories) || !("Case Study" in categories[]->title))
  ] {
    "slug": slug.current,
    _updatedAt
  }
}`;

function toValidDate(value?: string | null): Date | undefined {
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

function getLatestDate(docs: SitemapEntryDoc[]): Date | undefined {
  let latest: Date | undefined;
  for (const doc of docs) {
    const date = toValidDate(doc._updatedAt);
    if (date && (!latest || date.getTime() > latest.getTime())) {
      latest = date;
    }
  }
  return latest;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { insights, caseStudies } = await client.fetch<{
    insights: SitemapEntryDoc[];
    caseStudies: SitemapEntryDoc[];
  }>(sitemapQuery, {}, { next: { revalidate: 3600 } });

  const latestCaseStudyDate = getLatestDate(caseStudies);
  const latestInsightDate = getLatestDate(insights);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL },
    { url: `${BASE_URL}/about` },
    { url: `${BASE_URL}/services` },
    { url: `${BASE_URL}/showcase` },
    { url: `${BASE_URL}/contactus` },
    {
      url: `${BASE_URL}/case-studies`,
      ...(latestCaseStudyDate ? { lastModified: latestCaseStudyDate } : {}),
    },
    {
      url: `${BASE_URL}/insights`,
      ...(latestInsightDate ? { lastModified: latestInsightDate } : {}),
    },
    { url: `${BASE_URL}/privacy` },
    { url: `${BASE_URL}/terms` },
  ];

  const caseStudyUrls: MetadataRoute.Sitemap = caseStudies.map((study) => {
    const lastModified = toValidDate(study._updatedAt);
    return {
      url: `${BASE_URL}/case-studies/${study.slug}`,
      ...(lastModified ? { lastModified } : {}),
    };
  });

  const insightUrls: MetadataRoute.Sitemap = insights.map((post) => {
    const lastModified = toValidDate(post._updatedAt);
    return {
      url: `${BASE_URL}/insights/${post.slug}`,
      ...(lastModified ? { lastModified } : {}),
    };
  });

  return [...staticRoutes, ...caseStudyUrls, ...insightUrls];
}