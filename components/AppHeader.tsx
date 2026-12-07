"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const nav = [
  { href: "/", label: "Blog" },
  { href: "/about", label: "About" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/" || pathname.startsWith("/blog");
  return pathname.startsWith(href);
}

export function AppHeader() {
  const pathname = usePathname();

  return (
    <header className="flex items-center justify-between py-5 md:sticky md:top-0 md:h-dvh md:flex-col md:items-start md:justify-start md:gap-16 md:py-20">
      <Link href="/" className="text-2xl font-bold tracking-tight md:text-4xl">
        RB
      </Link>
      <nav aria-label="Main" className="flex gap-5 md:flex-col md:gap-8">
        {nav.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`w-fit text-sm transition-colors md:text-base ${
                active
                  ? "font-semibold text-accent underline decoration-2 underline-offset-8"
                  : "text-foreground hover:text-accent"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
