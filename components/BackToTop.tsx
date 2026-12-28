"use client";

/**
 * "Back to top" button for the portfolio (Next.js App Router + Tailwind CSS).
 *
 * Hidden at the top of the page; it fades in once the visitor has scrolled
 * down, and takes them back up. It is a link to #top (the site header), so it
 * also moves keyboard focus back to the top, and it works before JavaScript
 * loads. The trip is smooth through `scroll-behavior: smooth` in globals.css,
 * and instant for visitors who ask for less motion.
 * On phones it sits above the quick contact bar.
 */

import { useEffect, useState } from "react";
import { LuArrowUp } from "react-icons/lu";

const SHOW_AFTER = 600; // pixels scrolled before the button appears

// Class names are written out in full so Tailwind can find them.
// The tile is the logo tile from Skills.tsx; it lights up like the outlined buttons in Projects.tsx.
const BUTTON =
  "fixed bottom-6 right-6 z-20 grid size-11 place-items-center rounded-[10px] border border-[#3A463D] bg-[#1E2A22] text-[#B7E4B0] shadow-[0_14px_36px_-14px_rgba(0,0,0,0.7)] transition duration-200 ease-out hover:border-[#B7E4B0] motion-reduce:transition-none max-[641px]:bottom-[84px] max-[641px]:right-4";

export default function BackToTop() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const update = () => setShown(window.scrollY > SHOW_AFTER);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <a
      href="#top"
      aria-label="Back to top"
      className={`${BUTTON} ${shown ? "visible opacity-100" : "invisible translate-y-3 opacity-0"}`}
    >
      <LuArrowUp size={22} aria-hidden="true" />
    </a>
  );
}
