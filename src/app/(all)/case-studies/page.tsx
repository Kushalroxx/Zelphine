import type { Metadata } from "next";
import AllCaseStudies from "@/components/caseStudies/AllCaseStudies";

const SITE_URL = "https://zelphine.com";
const PAGE_URL = `${SITE_URL}/case-studies`;
const OG_IMAGE_URL = `${SITE_URL}/og-image.png`;

export const metadata: Metadata = {
  title: {
    absolute:
      "Software & AI Project Case Studies | Zelphine",
  },
  description:
    "Explore Zelphine's software and AI project case studies, covering career guidance platforms, resume intelligence, responsible AI, and custom web applications. Discover the problems, technical approaches, tools, and engineering decisions behind each project.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "Software & AI Project Case Studies | Zelphine",
    description:
      "Explore software and AI projects built by Zelphine. See the problems addressed, technologies used, system architecture, and engineering decisions behind each project.",
    url: PAGE_URL,
    siteName: "Zelphine",
    type: "website",
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: "Software and AI project case studies by Zelphine",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Software & AI Project Case Studies | Zelphine",
    description:
      "Discover Zelphine's software and AI projects, including career guidance, resume intelligence, responsible AI, and custom web applications.",
    images: [OG_IMAGE_URL],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const CASE_STUDY_SCHEMA_ITEMS = [
  {
    name: "CareerSathi AI",
    url: `${SITE_URL}/case-studies/careersathi`,
  },
  {
    name: "HireWise Pipeline",
    url: `${SITE_URL}/case-studies/hirewise`,
  },
  {
    name: "Aegis AI",
    url: `${SITE_URL}/case-studies/aegis-ai`,
  },
  // Uncomment if Lumina is active on /case-studies:
  // {
  //   name: "Lumina",
  //   url: `${SITE_URL}/case-studies/lumina`,
  // },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Software Engineering Case Studies | Zelphine",
      description:
        "Selected AI applications, SaaS platforms, and full-stack software engineering case studies by Zelphine.",
      isPartOf: {
        "@type": "WebSite",
        url: SITE_URL,
        name: "Zelphine",
      },
      mainEntity: {
        "@id": `${PAGE_URL}#itemlist`,
      },
    },
    {
      "@type": "ItemList",
      "@id": `${PAGE_URL}#itemlist`,
      itemListElement: CASE_STUDY_SCHEMA_ITEMS.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        url: item.url,
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "Case Studies",
          item: PAGE_URL,
        },
      ],
    },
  ],
};

// Keep POSTS_QUERY commented until re-enabling Sanity pagination:
// const POSTS_PER_PAGE = 10;
// const POSTS_QUERY = `{ ... }`;
// const options = { next: { revalidate: 86400 } };

export default function CaseStudiesPage() {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c"),
        }}
        type="application/ld+json"
      />
      <AllCaseStudies totalCount={1} page={1} />
    </>
  );
}