"use client";

/**
 * Hero for the portfolio (Next.js App Router + Tailwind CSS): the big title,
 * the mint card with your name and the CV button, the "what I work with"
 * panel, and the spinning stamp. Motion stops for visitors who ask for less.
 */

// Link to your CV, e.g. put the PDF in public/ and use "/Mohamed-Hatem-CV.pdf".
const CV_HREF = "/Mohamed-Hatem-CV.pdf";

const FRONT = ["Next.js", "React", "Tailwind", "TypeScript"];
const BACK = ["Node.js", "NestJS", "PostgreSQL", "MongoDB"];

const PROFILES = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mohamedhatem-dev" },
  { label: "GitHub", href: "https://github.com/72tommy72" },
  { label: "WhatsApp", href: "https://wa.me/201556664949" },
  { label: "CV", href: CV_HREF },
];

// Class names are written out in full so Tailwind can find them.
const STACK =
  "flex flex-col text-[clamp(1.5rem,2.6vw,2.5rem)] font-extrabold uppercase leading-[1.1] tracking-[-0.01em] text-[#C8C2AF]";

export default function Hero() {
  return (
    <section className="text-[#F4EEDC]">
      <style>
        {"@keyframes hero-cursor-blink{50%{opacity:0}}@keyframes hero-stamp-spin{to{transform:rotate(360deg)}}"}
      </style>

      <div className="mx-auto flex max-w-[1280px] flex-col gap-14 px-6 pb-24 pt-12">
        <div className="flex justify-center">
          <div className="flex min-w-0 flex-col gap-2.5">
            <h1 className="text-[clamp(2.5rem,6.4vw,5.5rem)] font-extrabold uppercase leading-none tracking-[-0.02em]">
              <span className="text-[#B7E4B0]">Full stack</span> developer
              <span
                aria-hidden="true"
                className="ml-[0.06em] inline-block h-[0.82em] w-[0.09em] animate-[hero-cursor-blink_1.1s_steps(1)_infinite] bg-[#B7E4B0] align-[-0.04em] motion-reduce:animate-none"
              />
            </h1>
            <p className="flex flex-col pl-[0.3em] text-sm leading-[1.3] text-[#A9B3A6]">
              <span className="text-[#F4EEDC]">Mohamed Hatem</span>
              <span>Front to back · Cairo, Egypt</span>
            </p>
          </div>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -bottom-16 -left-[72px] h-32 w-[150px] bg-[linear-gradient(#3E5A45_1px,transparent_1px),linear-gradient(90deg,#3E5A45_1px,transparent_1px)] bg-size-[16px_16px] max-[861px]:hidden"
          />

          <div className="relative grid min-[861px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div className="relative flex min-h-[460px] flex-col overflow-hidden bg-[#B7E4B0] text-[#101712]">
              <div className="flex min-w-0 flex-1 flex-col gap-[18px] px-6 py-8 min-[861px]:px-10 min-[861px]:pb-[72px] min-[861px]:pt-10">
                <p className="font-mono text-[13px]">{"{ hello, I'm }"}</p>
                <h2 className="text-[clamp(2.5rem,4.4vw,4rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.02em]">
                  Mohamed
                  <br />
                  Hatem
                </h2>
                <p className="max-w-[26em] text-[15px] font-medium leading-normal">
                  Full stack developer — I build the interface people use and the API behind it. Open to remote
                  roles worldwide and relocation.
                </p>
                <div className="mt-auto flex flex-col items-start gap-2.5 pt-6">
                  <p className="inline-flex items-center gap-2 rounded-full border border-[#101712] px-3 py-1.5 font-mono text-[12.5px]">
                    <span aria-hidden="true" className="inline-block size-2 rounded-full bg-[#101712]" />
                    Open to work
                  </p>
                  <a
                    href={CV_HREF}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-12 items-center gap-2 bg-[#101712] px-5 text-[15px] font-semibold text-[#B7E4B0] hover:text-[#F4EEDC]"
                  >
                    Download CV ↓
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col bg-[#262B28]">
              <div className="flex flex-1 flex-col gap-6 px-8 pb-8 pt-9">
                <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
                  <p className="font-mono text-[13px] text-[#B7E4B0]">{"{ what I work with }"}</p>
                  <nav
                    aria-label="Social"
                    className="flex flex-wrap gap-x-5 text-[13px] font-bold uppercase tracking-[0.06em]"
                  >
                    {PROFILES.map(({ label, href }) => (
                      <a key={label} href={href} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center hover:text-[#B7E4B0]">
                        {label}
                        <span aria-hidden="true">&nbsp;▸</span>
                      </a>
                    ))}
                  </nav>
                </div>

                <div className="grid grid-cols-2 gap-x-8 gap-y-5 max-[481px]:grid-cols-1">
                  <div className="flex min-w-0 flex-col gap-2">
                    <span className="font-mono text-[12.5px] leading-[1.4] text-[#C99260]">{"{ front }"}</span>
                    <p className={STACK}>
                      {FRONT.map((name) => (
                        <span key={name}>{name}</span>
                      ))}
                    </p>
                  </div>
                  <div className="flex min-w-0 flex-col gap-2">
                    <span className="flex flex-wrap items-center gap-2 font-mono text-[12.5px] leading-[1.4] text-[#C99260]">
                      {"{ back }"}
                      <span className="rounded-full border border-[#C99260] px-2 text-[11.5px]">favorite</span>
                    </span>
                    <p className={STACK}>
                      {BACK.map((name) => (
                        <span key={name}>{name}</span>
                      ))}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <a
                    href="#skills"
                    className="inline-flex min-h-11 items-center text-[13px] font-bold uppercase tracking-[0.08em] text-[#B7E4B0] hover:text-[#F4EEDC]"
                  >
                    And more
                  </a>
                  <span
                    aria-hidden="true"
                    className="mt-3 block h-3.5 max-w-[220px] flex-1 border-r-2 border-t-2 border-[#F4EEDC]"
                  />
                </div>
              </div>

              <a
                href="#skills"
                className="flex min-h-14 items-center justify-between gap-3 bg-[#F4EEDC] px-6 text-sm font-semibold text-[#101712] transition-colors hover:bg-[#B7E4B0] motion-reduce:transition-none"
              >
                <span aria-hidden="true">↓</span>
                <span>
                  <span aria-hidden="true">▸ </span>Check out all my skills<span aria-hidden="true"> ◂</span>
                </span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <svg
            viewBox="0 0 120 120"
            aria-hidden="true"
            className="absolute -bottom-14 -left-14 block size-[118px] animate-[hero-stamp-spin_20s_linear_infinite] motion-reduce:animate-none max-[861px]:-top-12 max-[861px]:bottom-auto max-[861px]:left-auto max-[861px]:right-2 max-[861px]:size-24"
          >
            <defs>
              <path id="hero-stamp-circle" d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0" />
            </defs>
            <circle cx="60" cy="60" r="58" fill="#F4EEDC" stroke="#C99260" strokeWidth="3" />
            <text className="font-sans text-[11px] font-extrabold tracking-[1.6px]" fill="#101712">
              <textPath href="#hero-stamp-circle">FULL STACK • BACKEND AT HEART •</textPath>
            </text>
            <circle cx="60" cy="60" r="5" fill="none" stroke="#101712" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </section>
  );
}
