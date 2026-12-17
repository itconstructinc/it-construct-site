import { PHONE_HREF } from "./site";

// Always-visible Call button on phones and small tablets
export default function ContactBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-white/15 bg-navy/95 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
      <a href={PHONE_HREF} className="block rounded-xl bg-sky py-3 text-center font-bold text-navy">
        Call
      </a>
    </div>
  );
}
