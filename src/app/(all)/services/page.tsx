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

export default function ServicesPage() {
  return <ServicesPageClient />
}
