"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { TiThMenu } from "react-icons/ti";
import { MdClose } from "react-icons/md";
import { usePathname } from "next/navigation";
import DesktopMenu from "../navbar/desktopMenu";
import MobileMenu from "../navbar/mobileMenu";
import Image from "next/image";
import logoImg from "../../../public/assets/logo.png";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
  { href: "/services", label: "SERVICES" },
  { href: "/case-studies", label: "WORK" },
  { href: "/showcase", label: "SHOWCASE" },
  { href: "/insights", label: "INSIGHTS" },
  { href: "/about", label: "ABOUT" },
  { href: "/contactus", label: "CONTACT" },
];
  const [isOpen, setIsOpen] = useState(false);


  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) setScrolled(true);
      else setScrolled(false);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    pathname.startsWith("/showcase/") ? null : 
    <>
   <motion.nav
   aria-label="Main Navigation"
  initial={{ opacity: 0, y: -5 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.2, type: "keyframes" }}
  className={`fixed left-1/2 -translate-x-1/2 z-[60] !text-foreground transition-all duration-300
    ${scrolled
      ? "top-3 w-[92%] max-w-7xl rounded-2xl bg-background/90 backdrop-blur-md border border-border shadow-sm"
      : "top-0 w-full rounded-none bg-background/85 backdrop-blur-md border-b border-border"
    }`}
>
  <div className="flex justify-between items-center px-4 md:px-8 p-2.5 md:py-3.5 max-w-7xl mx-auto">
    <Link href="/" className="text-lg md:text-2xl">
     <div className="flex items-center gap-2 h-full">
       <Image src={logoImg} className="w-8 md:w-9 h-8 md:h-9 object-contain" alt="Zelphine Logo" />
      <span className="font-black tracking-tight text-foreground">ZELPHINE</span>
     </div>
    </Link>

    {/* Desktop Menu */}
    <div className="hidden lg:flex px-4">
      <DesktopMenu
        navItems={navItems}
        pathname={pathname}
        />
    </div>
    {/* Hamburger */}
    <div className="lg:hidden text-2xl flex items-center text-foreground">
      <button
        type="button"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className="p-1.5 rounded-lg border border-transparent hover:border-border transition-colors"
      >
        {isOpen ? <MdClose /> : <TiThMenu />}
      </button>
    </div>
  </div>
</motion.nav>
<div className="w-full relative overflow-hidden">
        <MobileMenu
          isOpen={isOpen}
          navItems={navItems}
          pathname={pathname}
          closeMenu={() => setIsOpen(false)}
          />
      </div>
          </>
  );
}
