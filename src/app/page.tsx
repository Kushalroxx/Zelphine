import LandingPage from '@/components/landingPage/landingPage';
import { faqData } from '@/components/landingPage/faqData';
import type { Metadata } from 'next';
import React from 'react';

const SITE_URL = "https://zelphine.com";

export const metadata: Metadata = {
  title: {
    absolute:
      "Zelphine | Custom Software Development Company | AI, SaaS & Web Applications",
  },
  description:
    "Zelphine builds custom SaaS platforms, AI applications, APIs, internal tools, and modern web applications engineered for scale, reliability, and transparent pricing.",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Zelphine",
    title: "Zelphine | Custom Software Development Company",
    description:
      "We engineer custom SaaS platforms, AI applications, and secure production backends with transparent pricing and zero middlemen.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Zelphine - Custom Software Development Company",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zelphine | Custom Software Development Company",
    description:
      "Custom SaaS platforms, AI applications, and modern web platforms engineered for scale.",
    images: ["/og-image.png"],
  },
};

const HOME_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: SITE_URL,
      name: "Zelphine | Custom Software Development Company",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-US",
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: faqData.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

export default async function page() {
  // const res = await fetch(`${serverUrl}/service-demo`,{next:{revalidate:604800}})
  // const data = await res.json()
  // const serviceDemo = data.serviceDemo
  // const res2 = await fetch(`${serverUrl}/service`,{next:{revalidate:604800}})
  // const data2 = await res2.json()
  // const services = data2.services
  return (
    <div className='bg-background'>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(HOME_JSON_LD).replace(/</g, "\\u003c"),
        }}
      />
      <LandingPage />
    </div>
  );
}
