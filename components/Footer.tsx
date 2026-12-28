"use client";

/**
 * Site footer for the portfolio (Next.js App Router + Tailwind CSS).
 *
 * Built like the other sections: same colors and type. Three columns — who
 * you are, the page's sections, your profiles (each with the platform's real
 * logo from react-icons) — over a line with the copyright.
 */

import type { IconType } from "react-icons";
import { FaLinkedin } from "react-icons/fa";
import { SiGithub, SiGmail, SiWhatsapp } from "react-icons/si";

const CREAM = "#F4EEDC"; // logos whose brand color is too dark for the footer

const SECTIONS = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#work" },
  { label: "Contact", href: "#contact" },
];

const PROFILES: { label: string; href: string; Icon: IconType; color: string }[] = [
  { label: "GitHub", href: "https://github.com/72tommy72", Icon: SiGithub, color: CREAM },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mohamed-hatem-661383346/",
    Icon: FaLinkedin,
    color: CREAM,
  },
  { label: "WhatsApp", href: "https://wa.me/201556664949", Icon: SiWhatsapp, color: "#25D366" },
  { label: "Email", href: "mailto:mohamed27hatemm@gmail.com", Icon: SiGmail, color: "#EA4335" },
];

// Class names are written out in full so Tailwind can find them.
// The same text link as "More on GitHub" in Projects.tsx.
const LINK = "inline-flex min-h-11 items-center gap-2.5 text-sm text-[#A9B3A6] hover:text-[#F4EEDC]";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#2C3A31] bg-[#1A221D] text-[#F4EEDC]">
      <div className="mx-auto max-w-[1280px] px-6 pt-14">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 min-[760px]:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div className="col-span-2 flex flex-col items-start gap-2.5 min-[760px]:col-span-1">
            <p className="text-[1.35rem] font-extrabold leading-tight">Mohamed Hatem</p>
            <p className="font-mono text-[13px] text-[#B7E4B0]">Full Stack Developer</p>
            <p className="max-w-[30em] text-[15px] text-[#A9B3A6]">
              I build the interface people use and the API behind it.
            </p>
            <p className="mt-1.5 inline-flex items-center gap-2 rounded-full border border-[#3A463D] px-3 py-1.5 font-mono text-xs text-[#B7E4B0]">
              <span aria-hidden="true" className="size-2 rounded-full bg-[#B7E4B0]" />
              Open to work
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-col gap-2">
            <p className="font-mono text-xs text-[#7F8B7E]">Navigate</p>
            <ul className="flex flex-col">
              {SECTIONS.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} className={LINK}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-2">
            <p id="footer-profiles" className="font-mono text-xs text-[#7F8B7E]">
              Connect
            </p>
            <ul aria-labelledby="footer-profiles" className="flex flex-col">
              {PROFILES.map(({ label, href, Icon, color }) => (
                <li key={label}>
                  <a href={href} className={LINK}>
                    <Icon size={16} color={color} aria-hidden="true" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-[#2C3A31] pb-6 pt-5 font-mono text-[12.5px] text-[#7F8B7E]">
          <p>
            © <span suppressHydrationWarning>{year}</span> Mohamed Hatem. All rights reserved.
          </p>
          <p>Built with Next.js</p>
        </div>
      </div>
    </footer>
  );
}
