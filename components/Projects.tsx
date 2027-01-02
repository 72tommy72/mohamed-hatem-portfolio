"use client";

/**
 * Featured projects section for the portfolio (Next.js App Router + Tailwind CSS).
 *
 * Built the same way as Skills.tsx: same card, same colors, and each technology
 * in a project's pills shows its real logo (Simple Icons set in react-icons) in
 * its brand color. Logos too dark for the pills use the site's cream; ideas or
 * placeholders without a logo (OAuth2, PDFKit) get a neutral icon.
 *
 * Screenshots live in public/projects/. Each one is a real capture of the live
 * app at 1440 wide, cropped to 16:10 from the top left, so the card's
 * object-cover object-left-top shows it without squashing.
 */

import Image from "next/image";
import type { IconType } from "react-icons";
import {
  SiExpress,
  SiJsonwebtokens,
  SiMongodb,
  SiNestjs,
  SiNextdotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiRedis,
  SiSocketdotio,
  SiStripe,
  SiSwagger,
  SiTailwindcss,
  SiTypeorm,
  SiTypescript,
  SiVite,
  SiWhatsapp,
} from "react-icons/si";
import { LuCircleDashed, LuFileText, LuKeyRound } from "react-icons/lu";

const CREAM = "#F4EEDC"; // logos whose brand color is too dark for the pills
const MUTED = "#7F8B7E"; // ideas and placeholders that have no logo

const TECH: Record<string, { Icon: IconType; color: string }> = {
  React: { Icon: SiReact, color: "#61DAFB" },
  "Next.js": { Icon: SiNextdotjs, color: CREAM },
  Tailwind: { Icon: SiTailwindcss, color: "#06B6D4" },
  NestJS: { Icon: SiNestjs, color: "#E0234E" },
  TypeORM: { Icon: SiTypeorm, color: "#FE0803" },
  PostgreSQL: { Icon: SiPostgresql, color: "#4169E1" },
  JWT: { Icon: SiJsonwebtokens, color: CREAM },
  Vite: { Icon: SiVite, color: "#646CFF" },
  OAuth2: { Icon: LuKeyRound, color: MUTED },
  "Socket.IO": { Icon: SiSocketdotio, color: CREAM },
  Redis: { Icon: SiRedis, color: "#FF4438" },
  Express: { Icon: SiExpress, color: CREAM },
  MongoDB: { Icon: SiMongodb, color: "#47A248" },
  Swagger: { Icon: SiSwagger, color: "#85EA2D" },
  Stripe: { Icon: SiStripe, color: "#635BFF" },
  PDFKit: { Icon: LuFileText, color: MUTED },
  TypeScript: { Icon: SiTypescript, color: "#3178C6" },
  Prisma: { Icon: SiPrisma, color: CREAM },
  "WhatsApp Web": { Icon: SiWhatsapp, color: "#25D366" },
};

const PLACEHOLDER = { Icon: LuCircleDashed, color: MUTED };

type Project = {
  title: string;
  description: string;
  image: string;
  badge: { label: string; color: string };
  tech: string[];
  /** Real build stages, from the earlier repo's date to this one. Omitted when the project has no earlier stage. */
  stage?: string;
  /** Omitted when there is no live URL: the card then shows Code only. */
  primary?: { label: string; href: string };
  code: string;
};

type Group = {
  label: string;
  note: string;
  projects: Project[];
};

const FULL_STACK = { label: "Full stack", color: "#B7E4B0" };

const GROUPS: Group[] = [
  {
    label: "{ full stack apps }",
    note: "React front · my own API",
    projects: [
      {
        title: "Glow",
        description:
          "Arabic-first RTL shop for a beauty and accessories brand. Catalogue by section, cart, cash on delivery, and an admin app for products, stock, orders and invoices.",
        image: "/projects/glow.webp",
        badge: FULL_STACK,
        tech: ["React", "Tailwind", "Express", "MongoDB"],
        primary: { label: "Live demo", href: "https://glow-store-six.vercel.app" },
        code: "https://github.com/72tommy72/glow-store",
      },
      {
        title: "STUDIO",
        description:
          "English storefront for a silk clothing house. Three catalogue sections, product pages, cart, orders and an editorial journal, all edited from an admin panel.",
        image: "/projects/studio.webp",
        badge: FULL_STACK,
        tech: ["React", "Tailwind", "Express", "MongoDB"],
        primary: { label: "Live demo", href: "https://studio-store-mauve.vercel.app" },
        code: "https://github.com/72tommy72/studio-store",
      },
      {
        title: "Mawid",
        description:
          "Arabic-first booking platform. A customer finds a provider, picks a slot from that provider's own calendar and books it; providers run their services, working hours and day; admins oversee users, bookings and reports.",
        stage: "Backend Jul 2025 → full stack Dec 2026",
        image: "/projects/mawid.webp",
        badge: FULL_STACK,
        tech: ["React", "Tailwind", "Express", "Prisma", "PostgreSQL"],
        primary: { label: "Live demo", href: "https://mawid-web-phi.vercel.app" },
        code: "https://github.com/72tommy72/mawid-booking",
      },
      {
        title: "Academy",
        description:
          "Arabic course platform. Catalogue by category, lessons and instructors, enrolment and certificates, with a student side, an instructor studio and an admin console.",
        stage: "Backend Oct 2025 → full stack Dec 2026",
        image: "/projects/academy.webp",
        badge: FULL_STACK,
        tech: ["React", "NestJS", "TypeORM", "PostgreSQL"],
        primary: { label: "Live demo", href: "https://academy-platform-lovat.vercel.app" },
        code: "https://github.com/72tommy72/academy-platform",
      },
      {
        title: "Paprika",
        description:
          "Restaurant ordering, followed to the door. Customer, restaurant and driver roles share one system, with delivery or pickup and two-way ratings.",
        stage: "Backend Jul 2025 → full stack Dec 2026",
        image: "/projects/paprika.webp",
        badge: FULL_STACK,
        tech: ["React", "Express", "MongoDB"],
        primary: { label: "Live demo", href: "https://food-ordering-app-rust-alpha.vercel.app" },
        code: "https://github.com/72tommy72/food-ordering",
      },
      {
        title: "MedRecords",
        description:
          "Clinic records with a patient app, a doctor workspace and a staff console. Visits, lab and imaging results, invoices, an audit log, and prescriptions printed as A4 with QR verification.",
        stage: "Backend Sep 2025 → full stack Dec 2026",
        image: "/projects/medical-records.webp",
        badge: FULL_STACK,
        tech: ["NestJS", "MongoDB", "JWT", "Tailwind"],
        primary: { label: "Live demo", href: "https://clinic-medical-records.vercel.app" },
        code: "https://github.com/72tommy72/clinic-medical-records",
      },
      {
        title: "SaaS Billing",
        description:
          "Plans, subscriptions, seats, invoices and an audit log for a SaaS product, with a company admin and a platform operator.",
        image: "/projects/saas-billing.webp",
        badge: FULL_STACK,
        tech: ["React", "NestJS", "Prisma", "PostgreSQL"],
        primary: { label: "Live demo", href: "https://saas-billing-web.vercel.app" },
        code: "https://github.com/72tommy72/saas-billing-console",
      },
      {
        title: "Wasl",
        description: "Real-time chat: conversations, live delivery, presence and background jobs.",
        image: "/projects/realtime-chat.webp",
        badge: FULL_STACK,
        tech: ["NestJS", "Socket.IO", "Redis", "PostgreSQL"],
        primary: { label: "Live demo", href: "https://wasl-chat-web.vercel.app" },
        code: "https://github.com/72tommy72/wasl-chat",
      },
      {
        title: "Anemia Check",
        description:
          "Upload a lower-eyelid photo and get an anemia screening result. My graduation project.",
        stage: "Graduation project 2024 → rebuilt 2026",
        image: "/projects/anemia-check.webp",
        badge: { label: "Grade A", color: CREAM },
        tech: ["React", "Express", "MongoDB"],
        primary: { label: "Live demo", href: "https://anemia-check-web.vercel.app" },
        code: "https://github.com/72tommy72/anemia-check",
      },
    ],
  },
];

// Class names are written out in full so Tailwind can find them.
// The card is the same card as in Skills.tsx, clipped for its screenshot.
const CARD =
  "group flex min-w-0 flex-col overflow-hidden rounded-[18px] border border-[#2C3A31] bg-[#161F19] transition duration-300 ease-out hover:-translate-y-1.5 hover:border-[#B7E4B0]/55 hover:shadow-[0_22px_60px_-24px_rgba(183,228,176,0.45)] motion-reduce:transition-none motion-reduce:hover:translate-y-0";

const SHOT =
  "relative block aspect-[16/10] overflow-hidden border-b border-[#2C3A31] bg-[#0F1712] after:pointer-events-none after:absolute after:inset-0 after:z-10 after:rounded-t-[17px] after:content-[''] focus-visible:outline-hidden focus-visible:after:shadow-[inset_0_0_0_2px_#B7E4B0]";

const BUTTON_MINT =
  "inline-flex min-h-10 items-center rounded-[10px] bg-[#B7E4B0] px-3.5 text-sm font-semibold text-[#101712] transition-colors hover:bg-[#CDEDC7] motion-reduce:transition-none";

const BUTTON_LINE =
  "inline-flex min-h-10 items-center rounded-[10px] border border-[#3A463D] px-3.5 text-sm font-semibold text-[#F4EEDC] transition-colors hover:border-[#B7E4B0] motion-reduce:transition-none";

function TechPill({ name }: { name: string }) {
  const { Icon, color } = TECH[name] ?? PLACEHOLDER;
  return (
    <li className="inline-flex items-center gap-1.5 rounded-full border border-[#2C3A31] bg-[#1E2A22] py-[3px] pl-2 pr-2.5 text-[12.5px] leading-snug">
      <Icon size={13} color={color} aria-hidden="true" />
      {name}
    </li>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const { title, description, image, badge, tech, stage, primary, code } = project;

  const shot = (
    <>
      <Image
        src={image}
        alt=""
        fill
        sizes="(min-width: 1100px) 25vw, (min-width: 600px) 50vw, 100vw"
        className="object-cover object-left-top transition-transform duration-400 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
      <span
        className="absolute right-3 top-3 rounded-full border border-[#2C3A31] bg-[#101712] px-2.5 py-[3px] font-mono text-[11px]"
        style={{ color: badge.color }}
      >
        {badge.label}
      </span>
    </>
  );

  return (
    <article className={CARD}>
      {primary ? (
        <a
          href={primary.href}
          aria-label={`${title} — ${badge.label} — ${primary.label}`}
          className={SHOT}
        >
          {shot}
        </a>
      ) : (
        <div className={SHOT}>{shot}</div>
      )}

      <div className="flex flex-1 flex-col gap-2.5 p-[18px] pb-5">
        <h3 className="text-[1.2rem] font-extrabold leading-tight text-[#B7E4B0]">{title}</h3>
        <p className="text-[14.5px] leading-normal text-[#A9B3A6]">{description}</p>
        {stage ? (
          <p className="font-mono text-[11.5px] leading-snug text-[#7F8B7E]">{stage}</p>
        ) : null}
        <ul className="flex flex-wrap gap-1.5">
          {tech.map((name) => (
            <TechPill key={name} name={name} />
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-2.5 pt-2">
          {primary ? (
            <a href={primary.href} className={BUTTON_MINT}>
              {primary.label} ↗
            </a>
          ) : null}
          <a href={code} className={BUTTON_LINE}>
            Code ↗
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="work" className="border-t border-[#2C3A31] text-[#F4EEDC]">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-10 px-6 pb-24 pt-[88px]">
        <header className="flex flex-col items-center gap-2 text-center">
          <p className="font-mono text-[13px] text-[#B7E4B0]">{"{ my work }"}</p>
          <h2 className="text-[clamp(2rem,3.6vw,3rem)] font-extrabold uppercase leading-none tracking-[-0.01em]">
            Featured projects
          </h2>
          <p className="max-w-[38em] text-[#A9B3A6]">
            Full stack apps with a React front on my own API, each built in stages.
          </p>
        </header>

        {GROUPS.map((group) => (
          <div key={group.label} className="flex flex-col gap-[18px]">
            <p className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5">
              <span className="font-mono text-[13px] text-[#B7E4B0]">{group.label}</span>
              <span aria-hidden="true" className="h-px min-w-10 flex-1 bg-[#2C3A31]" />
              <span className="text-sm text-[#7F8B7E]">{group.note}</span>
            </p>
            <div className="grid gap-5 min-[600px]:grid-cols-2 min-[1100px]:grid-cols-4">
              {group.projects.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </div>
          </div>
        ))}

        <p className="flex flex-wrap items-center justify-center gap-x-5 text-sm">
          <span className="font-mono text-xs text-[#7F8B7E]">More on GitHub</span>
          <a
            href="https://github.com/72tommy72"
            className="inline-flex min-h-11 items-center text-[#B7E4B0] hover:text-[#F4EEDC]"
          >
            All repositories ↗
          </a>
        </p>
      </div>
    </section>
  );
}
