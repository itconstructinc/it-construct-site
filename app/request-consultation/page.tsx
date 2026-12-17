export const metadata = {
  title: "Request a Consultation | IT Construct Inc",
  description: "Request a consultation for structured cabling, Wi-Fi, cameras, and low-voltage build-outs.",
};

const PRESELECT: Record<string, string> = {
  wifi: "Wi-Fi / access point planning",
  cameras: "Cameras / NVR readiness",
  tv: "TV mounting",
  cabling: "Structured cabling (Cat6/Cat6A)",
};

export default async function RequestConsultationPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const picked = PRESELECT[(await searchParams).service ?? ""];
  return (
    <div className="bg-mist">
    <div className="rise mx-auto max-w-3xl px-6 py-16">
      <div className="mb-10">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-teal">Request a Consultation</p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight">
          Tell us about the project.
        </h1>
        <p className="mt-3 text-neutral-600">
          Share the basics and we’ll follow up to schedule a site walk or call.
        </p>

        <div className="mt-6 rounded-2xl bg-navy p-4 text-sm text-white">
          <strong>Licensed/Bonded</strong> • <strong>Background-checked crews</strong> • Clean installs • Labeled & documented
        </div>
      </div>

      <form
        className="space-y-6 rounded-3xl bg-white p-6 shadow-xl md:p-8"
        method="post"
        action="/api/request-consultation"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Full name" name="name" required />
          <Field label="Company (optional)" name="company" />
          <Field label="Email" name="email" type="email" required />
          <Field label="Phone" name="phone" type="tel" required />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Project address / city" name="location" required />
          <Field label="Timeline (e.g., rough-in date)" name="timeline" required />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Services needed</label>
          <div className="grid gap-2 sm:grid-cols-2 text-sm">
            <Check name="services" value="Structured cabling (Cat6/Cat6A)" checked={picked === "Structured cabling (Cat6/Cat6A)"} />
            <Check name="services" value="Wi-Fi / access point planning" checked={picked === "Wi-Fi / access point planning"} />
            <Check name="services" value="Cameras / NVR readiness" checked={picked === "Cameras / NVR readiness"} />
            <Check name="services" value="MDF/IDF build-outs / racks" checked={picked === "MDF/IDF build-outs / racks"} />
            <Check name="services" value="Access control" checked={picked === "Access control"} />
            <Check name="services" value="TV mounting" checked={picked === "TV mounting"} />
            <Check name="services" value="Other (describe below)" checked={picked === "Other (describe below)"} />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Project details</label>
          <textarea
            name="details"
            required
            rows={6}
            className="w-full rounded-xl border border-navy/20 bg-white px-3 py-2 outline-none transition focus:border-cyan focus:ring-4 focus:ring-cyan/25"
            placeholder="Square footage / unit count, number of drops, floor count, existing conduit, plans available, etc."
          />
        </div>

        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center rounded-xl bg-navy px-5 py-4 font-bold text-white transition hover:-translate-y-0.5 hover:bg-teal"
        >
          Submit request
        </button>

        <p className="text-xs text-neutral-500">
          We typically respond within 1 business day.
        </p>
      </form>
    </div>
    </div>
  );
}

function Field({
  label,
  name,
  required,
  type = "text",
}: {
  label: string;
  name: string;
  required?: boolean;
  type?: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium">
        {label} {required ? <span className="text-neutral-400">*</span> : null}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full rounded-xl border border-navy/20 bg-white px-3 py-2 outline-none transition focus:border-cyan focus:ring-4 focus:ring-cyan/25"
      />
    </div>
  );
}

function Check({ name, value, checked }: { name: string; value: string; checked?: boolean }) {
  return (
    <label className="flex items-center gap-2">
      <input type="checkbox" name={name} value={value} defaultChecked={checked} className="h-4 w-4" />
      <span>{value}</span>
    </label>
  );
}
