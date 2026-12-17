"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import MobileMenu from "./MobileMenu";
import Shield from "./Shield";
import { NAV, PHONE, PHONE_HREF } from "./site";

export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-navy/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3">
        <Link href="/" className="group flex items-center gap-3">
          <Shield className="h-11 w-auto transition-transform duration-300 group-hover:scale-110" />
          <span className="leading-none">
            <span className="block whitespace-nowrap text-lg font-extrabold text-white">IT CONSTRUCT</span>
            <span className="mt-1 block text-[10px] font-bold tracking-[0.6em] text-sky">INC</span>
          </span>
        </Link>

        <nav className="hidden gap-6 text-sm font-semibold text-white/75 lg:flex">
          {NAV.slice(1).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className="border-b-2 border-transparent py-1 transition-colors hover:text-white aria-[current=page]:border-sky aria-[current=page]:text-white"
            >
              {item.label === "Property / New Construction" ? "New Construction" : item.label}
            </Link>
          ))}
        </nav>

        <a href={PHONE_HREF} className="hidden whitespace-nowrap rounded-xl bg-sky px-4 py-2 text-sm font-bold text-navy transition hover:bg-white lg:block">
          {PHONE}
        </a>
        <MobileMenu />
      </div>
    </header>
  );
}
