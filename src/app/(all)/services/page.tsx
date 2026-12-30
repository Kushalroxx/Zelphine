import type { Metadata } from "next"
import ServicesPageClient from "@/components/services/services-page-client"

const PAGE_URL = "https://zelphine.com/services"

export const metadata: Metadata = {
  title: "Custom Software Development Services | Zelphine",
  description:
    "Explore Zelphine's custom software development services, including websites, e-commerce, SaaS applications, AI solutions, software upgrades and technical SEO.",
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
    title: "Custom Software Development Services | Zelphine",
    description:
      "Websites, e-commerce platforms, SaaS products, AI applications, software improvements and ongoing engineering support from Zelphine.",
    url: PAGE_URL,
    siteName: "Zelphine",
    type: "website",
    images: [
      {
        url: "https://zelphine.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Zelphine custom software development services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Custom Software Development Services | Zelphine",
    description:
      "Websites, SaaS, e-commerce, AI applications, software modernization and technical SEO.",
    images: ["https://zelphine.com/og-image.png"],
  },
}

import { FAQS, SERVICES } from "@/components/services/servicesData"

const SITE_URL = "https://zelphine.com"

const SERVICES_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Custom Software Development Services | Zelphine",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Services", item: PAGE_URL },
      ],
    },
    {
      "@type": "ItemList",
      "@id": `${PAGE_URL}#services`,
      itemListElement: SERVICES.map((service, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Service",
          name: service.title,
          description: service.summary,
          provider: { "@id": `${SITE_URL}/#organization` },
          areaServed: "Worldwide",
          url: `${PAGE_URL}#${service.id}`,
        },
      })),
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      mainEntity: FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
}

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(SERVICES_JSON_LD).replace(/</g, "\\u003c"),
        }}
      />
      <ServicesPageClient />
    </>
  )
}
