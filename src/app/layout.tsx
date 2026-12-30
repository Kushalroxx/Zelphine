import type { Metadata } from "next";
import { Poppins, Space_Mono } from "next/font/google";
import "./globals.css";
import NextTopLoader from 'nextjs-toploader';
import Navbar from "@/components/sections/navbar";
import ChatWidget from "@/components/chatbot/chatWidget";
import Script from "next/script";

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  display: 'swap',
  variable: '--font-poppins',
});

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
  variable: '--font-space-mono',
});

const SITE_URL = "https://zelphine.com";

const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Zelphine",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/assets/logo.png`,
      },
      image: `${SITE_URL}/og-image.png`,
      description:
        "Zelphine is a custom software development company building AI applications, SaaS platforms, internal business tools, APIs, and modern web applications.",
      email: "info@zelphine.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kolkata",
        addressRegion: "West Bengal",
        addressCountry: "IN",
      },
      sameAs: [
        "https://x.com/zelphinetech",
        "https://www.linkedin.com/company/zelphine",
        "https://github.com/orgs/Zelphine-Tech",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: "info@zelphine.com",
        telephone: "+91-8515013506",
        availableLanguage: ["English"],
      },
      founder: [
        {
          "@type": "Person",
          name: "Saswata Pal",
          jobTitle: "Co-Founder & AI/ML Engineer",
          sameAs: "https://www.linkedin.com/in/saswata-pal7/",
        },
        {
          "@type": "Person",
          name: "Benu Gopal Kanjilal",
          jobTitle: "Co-Founder & AI/ML & Data Pipeline Developer",
          sameAs: "https://www.linkedin.com/in/benug25/",
        },
        {
          "@type": "Person",
          name: "Kushal Mondal",
          jobTitle: "Co-Founder & Full-Stack & AI Application Engineer",
          sameAs: "https://www.linkedin.com/in/kushal-mondal-25a99b218/",
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Zelphine",
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-US",
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://zelphine.com"),

  title: {
    default:
      "Zelphine | Custom Software Development Company | AI, SaaS & Web Applications",
    template: "%s | Zelphine",
  },

  description:
    "Zelphine is a custom software development company building AI applications, SaaS platforms, internal business tools, APIs, and modern web applications. We engineer scalable software with Next.js, React, Node.js, TypeScript, PostgreSQL, and cloud infrastructure.",

  applicationName: "Zelphine",

  keywords: [
    "custom software development",
    "software development company",
    "custom software company",
    "AI development company",
    "AI application development",
    "AI software development",
    "AI automation",
    "SaaS development",
    "SaaS development company",
    "web application development",
    "custom web application",
    "full stack development",
    "Next.js development",
    "React development",
    "TypeScript development",
    "Node.js development",
    "backend development",
    "API development",
    "internal tools development",
    "business automation software",
    "workflow automation",
    "database application development",
    "dashboard development",
    "enterprise software",
    "startup MVP development",
    "software engineering agency",
    "product engineering",
    "cloud application development",
    "PostgreSQL development",
    "Zelphine",
  ],

  authors: [
    {
      name: "Zelphine",
      url: "https://zelphine.com",
    },
  ],

  creator: "Zelphine",

  publisher: "Zelphine",

  category: "Technology",

  alternates: {
    canonical: "https://zelphine.com",
  },

  icons: {
    icon: [
      {
        url: "/favicon.ico",
        sizes: "any",
      },
      {
        url: "/icon0.svg",
        type: "image/svg+xml",
      },
      {
        url: "/icon1.png",
        type: "image/png",
      },
    ],

    apple: [
      {
        url: "/apple-icon.png",
      },
    ],
  },

  appleWebApp: {
    capable: true,
    title: "Zelphine",
    statusBarStyle: "default",
  },

  openGraph: {
    type: "website",
    url: "https://zelphine.com",
    locale: "en_US",

    siteName: "Zelphine",

    title:
      "Custom Software Development Company | AI, SaaS & Web Applications",

    description:
      "We build custom software, AI applications, SaaS products, dashboards, APIs, internal business tools, and scalable web platforms engineered for performance and growth.",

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

    title:
      "Zelphine | Custom Software Development Company",

    description:
      "AI applications, SaaS products, business automation, APIs, internal tools, and modern web applications engineered for scale.",

    images: ["/og-image.png"],

    creator: "@zelphine",
  },

  robots: {
    index: true,
    follow: true,

    nocache: false,

    googleBot: {
      index: true,
      follow: true,

      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },

  other: {
    "ai-purpose":
      "Custom software development, AI engineering, SaaS development, business automation, web application development",

    "business-type":
      "Software Development Company",

    "coverage":
      "Worldwide",

    "target-audience":
      "Businesses, Startups, Enterprises",

    "software-services":
      "AI Applications, SaaS Platforms, Internal Tools, APIs, Dashboards, Automation Systems",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${spaceMono.variable}`}>
      <body className={`m-0 p-0 ${poppins.className} antialiased selection:!bg-primary selection:text-white`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(ORGANIZATION_JSON_LD).replace(/</g, "\\u003c"),
          }}
        />
        <NextTopLoader color="#5b43f5" showSpinner={false} />
        <Navbar />
        {children}
        <ChatWidget />
        <Script async src="https://www.googletagmanager.com/gtag/js?id=G-48XY6THQD4" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-48XY6THQD4');
  `}
        </Script>
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
    (function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "xq2qwp73ub");
      `}
        </Script>
      </body>
    </html>
  );
}