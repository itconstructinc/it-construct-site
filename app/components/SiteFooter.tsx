import Link from "next/link";
import Shield from "./Shield";
import { EMAIL, NAV, PHONE, PHONE_HREF } from "./site";

export default function SiteFooter() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 text-sm md:grid-cols-3">
        <div>
          <Shield className="h-14 w-auto" />
          <p className="mt-4 text-lg font-extrabold">IT CONSTRUCT INC</p>
          <p className="mt-1 text-white/70">Serving Seattle and nearby</p>
        </div>
        <nav className="flex flex-col gap-2">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="text-white/70 hover:text-sky">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-col gap-2">
          <a href={PHONE_HREF} className="text-2xl font-extrabold hover:text-sky">{PHONE}</a>
          <a href={`mailto:${EMAIL}`} className="break-all text-white/80 hover:text-sky">{EMAIL}</a>
          <Link href="/request-consultation" className="mt-3 w-fit rounded-xl bg-sky px-5 py-3 font-bold text-navy transition hover:bg-white">
            Request a Consultation
          </Link>
        </div>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-xs text-white/60">
        © {new Date().getFullYear()} IT Construct Inc.
      </p>
    </footer>
  );
}
