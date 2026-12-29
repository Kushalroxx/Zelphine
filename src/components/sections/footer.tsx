import Image from "next/image";
import Link from "next/link";
import React from "react";
import logoImg from "../../../public/assets/logo.png";

const companyLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/showcase", label: "Showcase" },
  { href: "/insights", label: "Insights" },
  { href: "/contactus", label: "Contact" },
];

const legalLinks = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
];

const socialLinks = [
  { href: "https://x.com/zelphinetech", label: "Twitter (X)" },
  { href: "https://www.linkedin.com/company/zelphine", label: "LinkedIn" },
  { href: "https://github.com/orgs/Zelphine-Tech", label: "GitHub" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background px-6 py-12 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 xl:flex-row xl:items-start xl:justify-between xl:gap-16">
        {/* Brand */}
        <div className="space-y-5 xl:w-64 xl:shrink-0">
          <Link
            href="/"
            aria-label="Zelphine homepage"
            className="inline-flex items-center gap-3"
          >
            <Image
              src={logoImg}
              className="h-8 w-8 object-contain md:h-10 md:w-10"
              alt="Zelphine logo"
            />
            <span className="text-xl font-black tracking-tight text-foreground md:text-2xl">
              ZELPHINE
            </span>
          </Link>

          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Building custom software, AI-powered applications and
            high-performance websites that help businesses move forward.
          </p>

          <Link
            href="/contactus"
            className="inline-flex items-center text-sm font-semibold text-foreground transition-colors hover:text-primary"
          >
            Let&apos;s build something together
            <span className="ml-2" aria-hidden="true">
              ↗
            </span>
          </Link>
        </div>

        {/* Footer Navigation */}
        <div className="grid min-w-0 flex-1 grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 md:gap-x-8 lg:grid-cols-5">
          {/* Location */}
          <div>
            <h2 className="mb-4 text-xs font-bold uppercase tracking-widest text-foreground">
              Location
            </h2>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>Remote-first</li>
              <li>Kolkata, West Bengal, India</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="mb-4 text-xs font-bold uppercase tracking-widest text-foreground">
              Contact
            </h2>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>
                <a
                  href="mailto:info@zelphine.com"
                  className="break-words font-medium transition-colors hover:text-primary"
                >
                  info@zelphine.com
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/918515013506"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium transition-colors hover:text-primary"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <Link
                  href="/contactus"
                  className="font-medium transition-colors hover:text-primary"
                >
                  Contact form
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h2 className="mb-4 text-xs font-bold uppercase tracking-widest text-foreground">
              Follow Us
            </h2>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              {socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-primary"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore */}
          <nav aria-label="Footer navigation">
            <h2 className="mb-4 text-xs font-bold uppercase tracking-widest text-foreground">
              Explore
            </h2>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              {companyLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Legal */}
          <nav aria-label="Legal" className="col-span-2 sm:col-span-1">
            <h2 className="mb-4 text-xs font-bold uppercase tracking-widest text-foreground">
              Legal
            </h2>
            <ul className="flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-muted-foreground sm:block sm:space-y-2.5">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {/* Copyright */}
      <div className="mx-auto mt-14 flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-border pt-8 text-center md:flex-row md:text-left">
        <p className="text-xs font-medium text-muted-foreground">
          © {new Date().getFullYear()} ZELPHINE. All rights reserved.
        </p>

        <p className="text-xs text-muted-foreground">
          Designed and engineered with purpose.
        </p>
      </div>
    </footer>
  );
}