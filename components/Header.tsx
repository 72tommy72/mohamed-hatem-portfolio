"use client";

/**
 * Site header for the portfolio (Next.js App Router + Tailwind CSS):
 * your photo and name, the page's sections, and your profiles.
 *
 * It carries id="top", so "Home" and the back-to-top button bring the whole
 * page, header included, back into view.
 * The photo lives in public/avatar.webp.
 */

import Image from "next/image";

// Link to your CV, e.g. put the PDF in public/ and use "/Mohamed-Hatem-CV.pdf".
// The same placeholder as CV_HREF in Hero.tsx and Contact.tsx.
const CV_HREF = "/Mohamed-Hatem-CV.pdf";

const SECTIONS = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  return (
    <header id="top" className="text-[#F4EEDC]">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-x-8 gap-y-3 px-6 py-5">
        <a href="#top" className="group flex min-h-11 items-center gap-3">
          <Image
            src="/avatar.webp"
            alt=""
            width={56}
            height={56}
            className="size-14 rounded-full object-cover shadow-[0_0_0_2px_#B7E4B0]"
          />
          <span className="flex flex-col text-[15px] leading-[1.2] text-[#B7E4B0] group-hover:text-[#F4EEDC]">
            <span>Mohamed</span>
            <span>Hatem</span>
          </span>
        </a>

        <nav aria-label="Main" className="flex flex-wrap items-center gap-x-7 gap-y-1 text-[15px] font-medium">
          {SECTIONS.map(({ label, href }, i) => (
            <a
              key={label}
              href={href}
              className={
                i === 0
                  ? "inline-flex min-h-11 items-center text-[#F4EEDC]"
                  : "inline-flex min-h-11 items-center text-[#B7E4B0] hover:text-[#F4EEDC]"
              }
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-medium">
          <a
            href="https://www.linkedin.com/in/mohamedhatem-dev"
            className="group inline-flex min-h-11 items-center"
          >
            <span className="bg-[#B7E4B0] px-1.5 py-px text-[#101712] group-hover:bg-[#CDEDC7]">linkedin ↗</span>
          </a>
          <a
            href="https://github.com/72tommy72"
            className="inline-flex min-h-11 items-center text-[#F4EEDC] hover:text-[#B7E4B0]"
          >
            github ↗
          </a>
          <a
            href="https://wa.me/201556664949"
            className="inline-flex min-h-11 items-center text-[#F4EEDC] hover:text-[#B7E4B0]"
          >
            whatsapp ↗
          </a>
          <a
            href={CV_HREF}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center text-[#F4EEDC] hover:text-[#B7E4B0]"
          >
            cv ↓
          </a>
        </div>
      </div>
    </header>
  );
}
