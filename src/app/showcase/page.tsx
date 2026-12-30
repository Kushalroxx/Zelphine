import React from "react";
import Footer from "@/components/sections/footer";
import ShowCaseHero from "@/components/showcase/showCaseHero";
import CareerSathiMockCard from "@/components/showcase/careerSathiMockCard";
import ApexFitMockCard from "@/components/showcase/apexfitMockCard";
import SerenitySpasMockCard from "@/components/showcase/serenityspasMockCard";
import ShowcaseCTA from "@/components/showcase/showcaseCTA";
import type { Metadata } from "next";

const PAGE_URL = "https://zelphine.com/showcase";

export const metadata: Metadata = {
  title: "Interactive Website Showcase & Design Concepts | Zelphine",

  description:
    "Explore interactive website concepts by Zelphine, featuring fitness and wellness website designs. Experience modern layouts, navigation and engaging digital experiences.",

  alternates: {
    canonical: PAGE_URL,
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },

  openGraph: {
    title: "Interactive Website Showcase | Zelphine",
    description:
      "Explore interactive website concepts for fitness, wellness and business brands. Discover modern website design and engaging digital experiences by Zelphine.",
    url: PAGE_URL,
    siteName: "Zelphine",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Interactive Website Showcase by Zelphine",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Interactive Website Showcase | Zelphine",
    description:
      "Explore interactive fitness and wellness website concepts designed by Zelphine.",
    images: ["/og-image.png"],
  },
};

const SITE_URL = "https://zelphine.com";

const SHOWCASE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Interactive Website Showcase & Design Concepts | Zelphine",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Showcase", item: PAGE_URL },
      ],
    },
  ],
};

export default function ShowcasePage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(SHOWCASE_JSON_LD).replace(/</g, "\\u003c"),
        }}
      />
      <ShowCaseHero />
      <section className="px-6 max-w-7xl mx-auto space-y-20 pb-20">
        <ApexFitMockCard />
        {/* <CareerSathiMockCard /> */}
        <SerenitySpasMockCard />
      </section>
      <ShowcaseCTA />
      <Footer/>
    </div>
  );
}