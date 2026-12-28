"use client";

/**
 * Quick contact bar for phones (640px and narrower): WhatsApp and Email stay
 * at the bottom of the screen. The page leaves room for it (see app/page.tsx).
 */

export default function MobileBar() {
  return (
    <nav aria-label="Quick contact" className="fixed inset-x-3 bottom-3 z-10 flex gap-2 min-[641px]:hidden">
      <a
        href="https://wa.me/201556664949"
        className="inline-flex min-h-12 flex-1 items-center justify-center rounded-xl border border-[#3A463D] bg-[#262B28] text-[15px] font-semibold text-[#F4EEDC]"
      >
        WhatsApp
      </a>
      <a
        href="mailto:mohamed27hatemm@gmail.com"
        className="inline-flex min-h-12 flex-1 items-center justify-center rounded-xl bg-[#B7E4B0] text-[15px] font-semibold text-[#101712]"
      >
        Email
      </a>
    </nav>
  );
}
