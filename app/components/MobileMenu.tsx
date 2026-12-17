"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV, PHONE, PHONE_HREF } from "./site";

export default function MobileMenu() {
  const pathname = usePathname();

  return (
    // key={pathname} closes the menu after a page change
    <details key={pathname} className="lg:hidden">
      <summary className="cursor-pointer list-none whitespace-nowrap rounded-lg border border-white/30 px-4 py-2 text-sm font-semibold text-white [&::-webkit-details-marker]:hidden">
        &#9776; Menu
      </summary>
      <nav className="rise absolute inset-x-0 top-full z-50 flex flex-col border-t border-white/10 bg-navy px-6 pb-6 pt-2 shadow-2xl">
        {NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={pathname === item.href ? "page" : undefined}
            className="border-b border-white/10 py-4 text-white aria-[current=page]:text-sky"
          >
            {item.label}
          </Link>
        ))}
        <Link href="/request-consultation" className="mt-5 rounded-xl bg-sky py-3 text-center font-bold text-navy">
          Request a Consultation
        </Link>
        <a href={PHONE_HREF} className="mt-3 rounded-xl border border-white/30 py-3 text-center font-bold text-white">
          Call or text {PHONE}
        </a>
      </nav>
    </details>
  );
}
