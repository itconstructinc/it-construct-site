import Link from "next/link";

export default function ThanksPage() {
  return (
    <div className="rise mx-auto max-w-2xl px-6 py-24 text-center">
      <h1 className="text-4xl font-extrabold tracking-tight">
        Request received.
      </h1>
      <p className="mt-3 text-neutral-600">
        We’ll follow up soon to schedule your consultation.
      </p>

      <Link
        href="/"
        className="mt-8 inline-flex rounded-xl bg-navy px-6 py-3 text-sm font-bold text-white"
      >
        Back to Home
      </Link>
    </div>
  );
}
