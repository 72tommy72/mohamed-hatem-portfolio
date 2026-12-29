"use client";

/**
 * About section for the portfolio (Next.js App Router + Tailwind CSS):
 * experience, why full stack, education and certifications, and the numbers
 * from the fleet platform in production.
 *
 * The "Why full stack?" paragraph is still a placeholder: write it in your
 * own words.
 */

type Stat = { value: string; label: string; detail: string };

const STATS: Stat[] = [
  { value: "10", label: "Modules", detail: "registry, drivers, violations, licenses, reports" },
  { value: "227", label: "Vehicles", detail: "in the fleet registry" },
  { value: "1,869", label: "Users", detail: "on one shared system" },
  { value: "3,476", label: "ATMs", detail: "on the operation's service routes" },
];

// Class names are written out in full so Tailwind can find them.
const COLUMN_TITLE = "text-[1.5rem] font-extrabold uppercase leading-tight";
const BRACE = "text-[#6FBF7A]";
const BODY = "text-[#D3CDBC]";
const TAG = "font-mono text-[12.5px] text-[#B7E4B0]";
const DATES = "font-mono text-[13px] text-[#A9B3A6]";
const OVERLINE = "font-mono text-[12.5px] uppercase tracking-[0.1em] text-[#B7E4B0]";

export default function About() {
  return (
    <section id="about" className="text-[#F4EEDC]">
      <div className="mx-auto flex max-w-[1280px] flex-col px-6 pb-24 pt-10">
        <p className="mb-1 text-[13px] text-[#A9B3A6]">Learn more</p>
        <div className="flex items-center gap-5">
          <h2 className="flex-none text-[clamp(2rem,3.6vw,3rem)] font-extrabold uppercase leading-none tracking-[-0.01em]">
            About me
          </h2>
          <span aria-hidden="true" className="block h-px flex-1 bg-[#B7E4B0]" />
        </div>

        <div className="grid gap-12 min-[861px]:grid-cols-2">
          <div className="flex flex-col gap-4">
            <span aria-hidden="true" className="ml-[40%] block h-14 w-px bg-[#B7E4B0]" />
            <h3 className={COLUMN_TITLE}>
              <span className={BRACE}>{"{ "}</span>My experience<span className={BRACE}>{" }"}</span>
            </h3>
            <div className="flex flex-col gap-1">
              <p className="text-[17px] font-semibold">
                Full Stack Developer · Egycash for Technological Cash Solutions
              </p>
              <p className={DATES}>Giza, Egypt · 06/2025 – Present</p>
            </div>
            <p className={BODY}>
              I build both sides of the fleet management platform behind a cash-in-transit operation.
            </p>
            <div className="flex flex-col gap-2">
              <p className={BODY}>
                <span className={TAG}>{"{ front }"}</span> RTL-first Arabic screens with live filtering — vehicle
                registry, driver records, the violations tracker, and a license document flow to upload, preview
                and print.
              </p>
              <p className={BODY}>
                <span className={TAG}>{"{ back }"}</span> REST APIs in Node.js and Express with JWT and
                role-based access, MongoDB aggregation behind the reports, CI/CD with GitHub Actions.
              </p>
            </div>
            <div className="flex flex-col gap-1 border-t border-[#2C3A31] pt-2">
              <p className="font-semibold">Full Stack Developer · Freelance</p>
              <p className={DATES}>Remote · 08/2024 – 05/2025</p>
              <p className={`mt-1 ${BODY}`}>
                E-commerce applications end to end — storefront and cart on the front, APIs and Stripe checkout
                on the back.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <span aria-hidden="true" className="ml-[80%] block h-14 w-px bg-[#B7E4B0]" />
            <h3 className={COLUMN_TITLE}>
              <span className={BRACE}>{"{ "}</span>Why full stack?<span className={BRACE}>{" }"}</span>
            </h3>
            <p className={BODY}>
              I like owning a feature from the screen people click to the data behind it. At Egycash that meant
              building both sides of a fleet platform operators use in Arabic every day, so when something breaks I
              follow it from the UI down to the query instead of waiting on anyone.
            </p>
            <div className="flex flex-col gap-2.5 border-t border-[#2C3A31] pt-2">
              <p className={OVERLINE}>Education</p>
              <p className="font-semibold">BSc Computer Science — Very Good</p>
              <p className="text-[15px] text-[#A9B3A6]">
                Higher Institute of Technology, 10th of Ramadan City · 2020 – 2024
              </p>
              <p className={`mt-1.5 ${OVERLINE}`}>Certifications</p>
              <p className="flex flex-col text-[15px] text-[#D3CDBC]">
                <span>Front-End Diploma — Route · 2022</span>
                <span>Back-End Diploma — Route · 2023</span>
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3.5 pt-16">
          <p className="flex flex-wrap items-baseline gap-x-3.5 gap-y-1">
            <span className="font-mono text-[13px] text-[#B7E4B0]">{"{ in production }"}</span>
            <span className="text-[15px] text-[#A9B3A6]">The fleet platform I build and maintain at Egycash.</span>
          </p>
          <div className="grid grid-cols-4 gap-px border border-[#2C3A31] bg-[#2C3A31] max-[861px]:grid-cols-2">
            {STATS.map(({ value, label, detail }) => (
              <p key={label} className="flex flex-col gap-1 bg-[#121A15] px-6 py-[22px]">
                <span className="text-[2.75rem] font-extrabold leading-none">{value}</span>
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#C99260]">{label}</span>
                <span className="text-sm text-[#A9B3A6]">{detail}</span>
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
