import Image from "next/image";
import Link from "next/link";

const nav = [
  { href: "/", label: "Home" },
  { href: "/business", label: "Business" },
  { href: "/homeowners", label: "Homeowners" },
  { href: "/network-engineering", label: "Network Engineering" },
  { href: "/property-newbuild", label: "Property / New Construction" },
];

export default function SiteHeader() {
  return (
    <header className="border-b">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/brand/itconstruct-logo-horizontal.png"
              alt="IT Construct Inc"
              width={260}
              height={60}
              priority
              className="hidden md:block h-18 lg:h-20 w-auto"
            />
            <span className="md:hidden font-semibold tracking-tight">
              IT Construct
            </span>
          </Link>

          <div className="hidden md:flex flex-col text-sm text-neutral-300">
            <a
              href="tel:+19803520113"
              className="hover:text-neutral-200 transition"
            >
              (980) 352-0113
            </a>
            <a
              href="mailto:support@itconstructinc.com"
              className="hover:text-neutral-200 transition"
            >
              support@itconstructinc.com
            </a>
          </div>
        </div>

        <nav className="hidden md:flex gap-6 text-sm text-neutral-500">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors duration-200 hover:text-neutral-200"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/request-consultation"
          className="rounded-xl bg-black px-4 py-2 text-sm font-medium text-white"
        >
          Request a Consultation
        </Link>
      </div>
    </header>
  );
}
