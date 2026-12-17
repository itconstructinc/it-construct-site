import Link from "next/link";
import Reveal from "./Reveal";

const needs = [
  { label: "Wi-Fi", hint: "Dead zones, slow or dropping", key: "wifi", icon: "M2 9a15 15 0 0 1 20 0M5.5 13a10 10 0 0 1 13 0M9 17a5 5 0 0 1 6 0M12 20.5h.01" },
  { label: "Cameras", hint: "Install or pre-wire", key: "cameras", icon: "M3 7l13 4-2 6-13-4zM16 11l5 1.5-1.5 4.5-4.5-1.5M6 15v5H2" },
  { label: "TV mounting", hint: "On the wall, wires tidy", key: "tv", icon: "M3 4h18v12H3zM8 20h8M12 16v4" },
  { label: "Cabling", hint: "Drops, racks and cleanup", key: "cabling", icon: "M7 3h10v8H7zM10 3v4M14 3v4M12 11v4c0 4-8 2-8 6" },
];

export default function NeedPicker() {
  return (
    <section className="mx-auto max-w-5xl px-6 pt-20">
      <Reveal>
        <h2 className="text-center text-3xl font-extrabold md:text-4xl">What do you need?</h2>
        <p className="mt-3 text-center text-navy/70">Tap one and we’ll start your request for you.</p>
      </Reveal>
      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
        {needs.map((n, i) => (
          <Reveal key={n.key} delay={i * 100} className="h-full">
            <Link href={`/request-consultation?service=${n.key}`} className="group flex h-full flex-col items-center rounded-2xl border-2 border-cyan/25 p-6 text-center transition duration-300 hover:-translate-y-2 hover:border-navy hover:bg-navy hover:text-white hover:shadow-xl">
              <svg viewBox="0 0 24 24" className="h-12 w-12 text-cyan transition-transform group-hover:scale-110" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={n.icon} />
              </svg>
              <span className="mt-4 font-bold">{n.label}</span>
              <span className="mt-1 text-xs opacity-70">{n.hint}</span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
