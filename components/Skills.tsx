"use client";

/**
 * Tech stack section for the portfolio (Next.js App Router + Tailwind CSS).
 *
 * Setup:  npm i react-icons
 * Use:    import Skills from "@/components/Skills";  then  <Skills />
 *
 * Each technology is a row: its real logo in a dark tile (Simple Icons set in
 * react-icons, in its brand color), then its name, then a small role tag.
 * Logos whose brand color is too dark to read on the tiles (Next.js, Express,
 * Socket.IO, Vercel, ...) use the site's cream instead.
 * The scrolling strip under the cards shows each item's logo next to its name;
 * ideas that have no logo (RBAC, OOP, SOLID, ...) get a neutral line icon.
 *
 * Fonts: `font-mono` is Geist Mono in the default create-next-app setup;
 * headings and body inherit the page font (Outfit).
 */

import type { IconType } from "react-icons";
import {
  SiCloudinary,
  SiDocker,
  SiEjs,
  SiExpress,
  SiGit,
  SiGithubactions,
  SiHtml5,
  SiJavascript,
  SiJest,
  SiJsonwebtokens,
  SiMongodb,
  SiMongoose,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPassport,
  SiPostgresql,
  SiPrisma,
  SiRailway,
  SiReact,
  SiRedis,
  SiSocketdotio,
  SiSwagger,
  SiTailwindcss,
  SiTypeorm,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import {
  LuArrowLeftRight,
  LuBoxes,
  LuCreditCard,
  LuFlaskConical,
  LuKeyRound,
  LuLayers,
  LuListChecks,
  LuPuzzle,
  LuShieldCheck,
} from "react-icons/lu";

const CREAM = "#F4EEDC"; // logos whose brand color is too dark for the tiles
const MUTED = "#7F8B7E"; // ideas that have no logo

type Tech = {
  name: string;
  Icon: IconType;
  color: string;
  role?: string;
};

type Group = {
  title: string;
  subtitle: string;
  /** Lit by default: the quiet hint that backend is the favorite side. */
  featured?: boolean;
  items: Tech[];
};

const GROUPS: Group[] = [
  {
    title: "Frontend",
    subtitle: "Screens people use",
    items: [
      { name: "React", role: "UI library", Icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", role: "Framework", Icon: SiNextdotjs, color: CREAM },
      { name: "TypeScript", role: "Typed JS", Icon: SiTypescript, color: "#3178C6" },
      { name: "Tailwind CSS", role: "Styling", Icon: SiTailwindcss, color: "#06B6D4" },
      { name: "JavaScript", role: "Language", Icon: SiJavascript, color: "#F7DF1E" },
      { name: "HTML & CSS", role: "Markup", Icon: SiHtml5, color: "#E34F26" },
    ],
  },
  {
    title: "Backend",
    subtitle: "APIs and data behind them",
    featured: true,
    items: [
      { name: "Node.js", role: "Runtime", Icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express", role: "HTTP", Icon: SiExpress, color: CREAM },
      { name: "NestJS", role: "Framework", Icon: SiNestjs, color: "#E0234E" },
      { name: "MongoDB", role: "NoSQL", Icon: SiMongodb, color: "#47A248" },
      { name: "PostgreSQL", role: "SQL", Icon: SiPostgresql, color: "#4169E1" },
      { name: "Socket.IO", role: "Real-time", Icon: SiSocketdotio, color: CREAM },
    ],
  },
  {
    title: "DevOps & Cloud",
    subtitle: "Shipping and running it",
    items: [
      { name: "Git & GitHub", role: "Versioning", Icon: SiGit, color: "#F05032" },
      { name: "GitHub Actions", role: "CI/CD", Icon: SiGithubactions, color: "#2088FF" },
      { name: "Docker", role: "Containers", Icon: SiDocker, color: "#2496ED" },
      { name: "Cloudinary", role: "Media", Icon: SiCloudinary, color: CREAM },
      { name: "Vercel", role: "Hosting", Icon: SiVercel, color: CREAM },
      { name: "Railway", role: "Hosting", Icon: SiRailway, color: CREAM },
    ],
  },
];

const TOOLBOX: Tech[] = [
  { name: "Redis", Icon: SiRedis, color: "#FF4438" },
  { name: "Paymob", Icon: LuCreditCard, color: MUTED },
  { name: "BullMQ", Icon: LuListChecks, color: MUTED },
  { name: "Prisma", Icon: SiPrisma, color: CREAM },
  { name: "TypeORM", Icon: SiTypeorm, color: "#FE0803" },
  { name: "Mongoose", Icon: SiMongoose, color: CREAM },
  { name: "JWT", Icon: SiJsonwebtokens, color: CREAM },
  { name: "RBAC", Icon: LuShieldCheck, color: MUTED },
  { name: "OAuth2", Icon: LuKeyRound, color: MUTED },
  { name: "Passport", Icon: SiPassport, color: "#34E27A" },
  { name: "Jest", Icon: SiJest, color: CREAM },
  { name: "Supertest", Icon: LuFlaskConical, color: MUTED },
  { name: "Swagger", Icon: SiSwagger, color: "#85EA2D" },
  { name: "EJS", Icon: SiEjs, color: "#B4CA65" },
  { name: "REST APIs", Icon: LuArrowLeftRight, color: MUTED },
  { name: "OOP", Icon: LuBoxes, color: MUTED },
  { name: "SOLID", Icon: LuLayers, color: MUTED },
  { name: "Design patterns", Icon: LuPuzzle, color: MUTED },
];

// Class names are written out in full so Tailwind can find them.
const CARD =
  "rounded-[18px] border bg-[#161F19] px-6 pb-[22px] pt-[26px] transition duration-300 ease-out motion-reduce:transition-none";

const CARD_IDLE =
  "border-[#2C3A31] hover:-translate-y-1.5 hover:border-[#B7E4B0]/55 hover:shadow-[0_22px_60px_-24px_rgba(183,228,176,0.45)] motion-reduce:hover:translate-y-0";

const CARD_LIT =
  "-translate-y-1.5 border-[#B7E4B0]/55 shadow-[0_22px_60px_-24px_rgba(183,228,176,0.45)] motion-reduce:translate-y-0";

export default function Skills() {
  // Two copies of the list so the strip can loop without a gap.
  const strip = [...TOOLBOX, ...TOOLBOX];

  return (
    <section id="skills" className="border-t border-[#2C3A31] text-[#F4EEDC]">
      <style>{"@keyframes skills-marquee{to{transform:translateX(-50%)}}"}</style>

      <div className="mx-auto flex max-w-[1280px] flex-col gap-10 px-6 pb-24 pt-[88px]">
        <header className="flex flex-col items-center gap-2 text-center">
          <p className="font-mono text-[13px] text-[#B7E4B0]">{"{ skills }"}</p>
          <h2 className="text-[clamp(2rem,3.6vw,3rem)] font-extrabold uppercase leading-none tracking-[-0.01em]">
            Tech stack
          </h2>
          <p className="max-w-[36em] text-[#A9B3A6]">The tools I build with, front to back.</p>
        </header>

        <div className="grid items-start gap-[22px] lg:grid-cols-3">
          {GROUPS.map((group) => (
            <article
              key={group.title}
              className={`${CARD} ${group.featured ? CARD_LIT : CARD_IDLE}`}
            >
              <div className="mb-[18px] flex flex-col items-center gap-1 text-center">
                <h3 className="text-[1.35rem] font-extrabold leading-tight text-[#B7E4B0]">
                  {group.title}
                </h3>
                <p className="font-mono text-xs text-[#7F8B7E]">{group.subtitle}</p>
              </div>

              <ul className="flex flex-col gap-3">
                {group.items.map(({ name, role, Icon, color }) => (
                  <li
                    key={name}
                    className="grid grid-cols-[40px_minmax(0,1fr)_auto] items-center gap-3"
                  >
                    <span
                      aria-hidden="true"
                      className="grid size-10 place-items-center rounded-[10px] border border-[#2C3A31] bg-[#1E2A22]"
                    >
                      <Icon size={22} color={color} />
                    </span>
                    <span className="min-w-0 text-[15.5px] font-semibold leading-tight">{name}</span>
                    <span className="whitespace-nowrap font-mono text-[11.5px] text-[#7F8B7E]">
                      {role}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="flex flex-col items-center gap-3.5">
          <h3 id="toolbox-title" className="text-[15px] font-normal text-[#7F8B7E]">
            Also in my toolbox
          </h3>
          <div className="w-full overflow-hidden">
            <ul
              aria-labelledby="toolbox-title"
              className="flex w-max animate-[skills-marquee_45s_linear_infinite] motion-reduce:w-full motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-2"
            >
              {strip.map(({ name, Icon, color }, i) => {
                const copy = i >= TOOLBOX.length;
                return (
                  <li
                    key={`${name}-${i}`}
                    aria-hidden={copy || undefined}
                    className={`flex flex-none items-center gap-2 px-[22px] font-mono text-sm text-[#A9B3A6] ${copy ? "motion-reduce:hidden" : ""}`}
                  >
                    <Icon size={16} color={color} aria-hidden="true" />
                    {name}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
