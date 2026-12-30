import Link from "next/link";

export default function DesktopMenu({ navItems, pathname }:{
    navItems: { href: string; label: string }[];
    pathname: string;
}) {
  return (
    <div className="flex items-center gap-8">
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={`text-sm tracking-wide hover:text-primary transition-colors font-semibold ${pathname.startsWith(item.href) ? "text-primary underline underline-offset-4 decoration-2" : "text-foreground/75"}`}
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
}
