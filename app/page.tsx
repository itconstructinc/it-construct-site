import Image from "next/image";
import Link from "next/link";
import NeedPicker from "./components/NeedPicker";
import Reveal from "./components/Reveal";
import Skyline from "./components/Skyline";

const audiences = [
  { href: "/business", title: "Business", text: "POS, guest Wi-Fi, cameras and clean cabling that keep you open.", photo: "/photos/office.jpg" },
  { href: "/homeowners", title: "Homeowners", text: "Fix dead zones, run hardlines and get your home camera-ready.", photo: "/photos/router.jpg" },
  { href: "/network-engineering", title: "Network Engineering", text: "Configuration, segmentation and documentation you can follow.", photo: "/photos/rack.jpg" },
  { href: "/property-newbuild", title: "New Construction", text: "Pre-wire and build-outs done before the walls close.", photo: "/photos/dome.jpg" },
];

const steps = [
  ["1", "Tell us about it", "Send the basics. We typically respond within 1 business day."],
  ["2", "Site walk or call", "We look at the space and agree on the scope."],
  ["3", "Clean install", "Labeled, tested and documented before we leave."],
];

export default function Home() {
  return (
    <>
      <section className="bg-blueprint overflow-hidden text-white">
        <div className="mx-auto max-w-5xl px-6 pt-16 text-center md:pt-24">
          <p className="rise text-xs font-bold uppercase tracking-[0.35em] text-sky">IT Construct Inc · Seattle</p>
          <h1 className="rise mt-5 text-4xl font-extrabold leading-tight md:text-6xl" style={{ animationDelay: "0.15s" }}>
            Network Infrastructure You Don’t Have to Worry About&nbsp;— <span className="text-sky">Built with Precision</span>
          </h1>
          <p className="rise mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/80" style={{ animationDelay: "0.3s" }}>
            Professional network engineering, structured cabling, Wi-Fi deployment and security camera infrastructure for businesses, builders and property owners.
          </p>
          <div className="rise mt-9 flex flex-wrap justify-center gap-4" style={{ animationDelay: "0.45s" }}>
            <Link href="/request-consultation" className="rounded-xl bg-sky px-7 py-4 font-bold text-navy shadow-lg transition hover:-translate-y-1 hover:bg-white">
              Request a Consultation
            </Link>
            <Link href="#services" className="rounded-xl border border-white/40 px-7 py-4 font-bold transition hover:-translate-y-1 hover:border-white">
              See what we do
            </Link>
          </div>
          <p className="mt-6 text-sm font-semibold text-white/70">Licensed • Bonded • Background-Checked Crews</p>
        </div>
        <Skyline className="mx-auto mt-6 max-w-5xl" />
      </section>

      <NeedPicker />

      <section id="services" className="mt-20 scroll-mt-20 bg-mist">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Reveal>
            <h2 className="text-center text-3xl font-extrabold md:text-4xl">What can we build for you?</h2>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map((a, i) => (
              <Reveal key={a.href} delay={i * 120} className="h-full">
                <Link href={a.href} className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
                  <div className="relative h-40 overflow-hidden">
                    <Image src={a.photo} alt="" fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-110" />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-bold">{a.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-navy/70">{a.text}</p>
                    <span className="mt-4 text-sm font-bold text-teal">
                      Explore <span className="inline-block transition-transform group-hover:translate-x-2">→</span>
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20">
        <Reveal>
          <h2 className="text-center text-3xl font-extrabold md:text-4xl">How it works</h2>
        </Reveal>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {steps.map(([n, title, text], i) => (
            <Reveal key={n} delay={i * 180} className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-navy text-2xl font-extrabold text-sky ring-4 ring-cyan/30">{n}</div>
              <h3 className="mt-5 text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy/70">{text}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
