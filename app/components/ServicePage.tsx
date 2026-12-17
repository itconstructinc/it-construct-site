import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import Skyline from "./Skyline";
import { PHONE, PHONE_HREF } from "./site";

type Props = {
  eyebrow: string;
  title: string;
  intro: string;
  photo: string;
  listTitle: string;
  listIntro: string;
  services: string[];
  extraTitle: string;
  extras: string[];
  showRate?: boolean;
};

export default function ServicePage(p: Props) {
  return (
    <>
      <section className="bg-blueprint overflow-hidden text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 pt-14 md:grid-cols-[3fr_2fr]">
          <div className="rise">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-sky">{p.eyebrow}</p>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight md:text-5xl">{p.title}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">{p.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/request-consultation" className="rounded-xl bg-sky px-6 py-3 font-bold text-navy transition hover:-translate-y-1 hover:bg-white">
                Request a Consultation
              </Link>
              <a href={PHONE_HREF} className="rounded-xl border border-white/40 px-6 py-3 font-bold transition hover:-translate-y-1 hover:border-white">
                Call {PHONE}
              </a>
            </div>
          </div>
          <div className="float relative h-56 overflow-hidden rounded-3xl shadow-2xl ring-4 ring-white/15 md:h-72">
            <Image src={p.photo} alt="" fill priority sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
          </div>
        </div>
        <Skyline className="mx-auto mt-6 max-w-3xl" />
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <Reveal>
          <h2 className="text-3xl font-extrabold">{p.listTitle}</h2>
          <p className="mt-3 text-navy/70">{p.listIntro}</p>
        </Reveal>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {p.services.map((item, i) => (
            <li key={item}>
              <Reveal delay={(i % 2) * 120} className="h-full">
                <div className="flex h-full items-start gap-4 rounded-2xl border border-cyan/25 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-cyan hover:shadow-lg">
                  <span className="mt-1 h-3 w-3 flex-none rounded-full border-[3px] border-cyan" />
                  <span className="text-sm font-semibold leading-relaxed">{item}</span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        {p.showRate && (
          <Reveal className="mt-10">
            <p className="border-y border-cyan/40 py-4 text-center">
              <strong className="text-xl font-extrabold">$69 first hour</strong>
              <span className="mt-1 block text-sm text-navy/70 sm:ml-4 sm:mt-0 sm:inline">
                Quick site visits, surveys, TV mounting and small jobs
              </span>
            </p>
          </Reveal>
        )}

        <Reveal className="mt-10">
          <div className="rounded-3xl bg-mist p-8">
            <h3 className="text-xl font-bold">{p.extraTitle}</h3>
            <ul className="mt-4 grid gap-3 text-sm md:grid-cols-2">
              {p.extras.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="font-extrabold text-teal">›</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>
    </>
  );
}
