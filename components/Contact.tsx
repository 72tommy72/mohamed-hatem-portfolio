"use client";

/**
 * Contact section for the portfolio (Next.js App Router + Tailwind CSS).
 *
 * Built the same way as Skills.tsx and Projects.tsx: same section frame, same
 * cards, same colors. Each contact card shows the platform's real logo
 * (react-icons). Above the cards sits a Lottie animation, played by
 * LottieFiles' own React player (@lottiefiles/dotlottie-react).
 *
 * Swap the animation: download any animation from lottiefiles.com as
 * "Lottie JSON" (or ".lottie"), put it in public/lottie/, and point
 * ANIMATION_SRC at it.
 *
 * The form sends JSON — { name, email, subject, message } — to your own API.
 * Set NEXT_PUBLIC_CONTACT_ENDPOINT to its URL (for example in .env.local).
 * Until it is set, the form tells the visitor it isn't connected yet and
 * gives your email instead.
 */

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import type { DotLottie } from "@lottiefiles/dotlottie-react";
import type { IconType } from "react-icons";
import { FaLinkedin } from "react-icons/fa";
import { LuMapPin } from "react-icons/lu";
import { SiGithub, SiGmail, SiWhatsapp } from "react-icons/si";

// LottieFiles' React player. Its code loads only when the animation is about to be seen.
const DotLottieReact = dynamic(
  () => import("@lottiefiles/dotlottie-react").then((mod) => mod.DotLottieReact),
  { ssr: false },
);

// The animation: any Lottie JSON or .lottie file in public/lottie/.
const ANIMATION_SRC = "/lottie/contact.json";
// Visitors who ask for less motion see one frame, this far into the animation (0 to 1).
const STILL_AT = 0.45;

// Your API's contact endpoint. It receives a JSON POST: { name, email, subject, message }.
const CONTACT_ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? "";

// Link to your CV, e.g. put the PDF in public/ and use "/Mohamed-Hatem-CV.pdf".
const CV_HREF = "/Mohamed-Hatem-CV.pdf";

const EMAIL = "mohamed27hatemm@gmail.com";
const CREAM = "#F4EEDC"; // logos whose brand color is too dark for the tiles
const MUTED = "#7F8B7E"; // icons that are not a logo

type Channel = {
  label: string;
  value: string;
  href?: string;
  Icon: IconType;
  color: string;
};

const CHANNELS: Channel[] = [
  { label: "Email", value: EMAIL, href: `mailto:${EMAIL}`, Icon: SiGmail, color: "#EA4335" },
  {
    label: "WhatsApp",
    value: "+20 155 666 4949",
    href: "https://wa.me/201556664949",
    Icon: SiWhatsapp,
    color: "#25D366",
  },
  {
    label: "LinkedIn",
    value: "Mohamed Hatem",
    href: "https://www.linkedin.com/in/mohamedhatem-dev",
    Icon: FaLinkedin,
    color: CREAM,
  },
  {
    label: "GitHub",
    value: "github.com/72tommy72",
    href: "https://github.com/72tommy72",
    Icon: SiGithub,
    color: CREAM,
  },
  { label: "Location", value: "Cairo, Egypt · open to relocation", Icon: LuMapPin, color: MUTED },
];

// Class names are written out in full so Tailwind can find them.
// The card is the same card as in Skills.tsx and Projects.tsx.
const CARD =
  "rounded-[18px] border border-[#2C3A31] bg-[#161F19] transition duration-300 ease-out hover:-translate-y-1.5 hover:border-[#B7E4B0]/55 hover:shadow-[0_22px_60px_-24px_rgba(183,228,176,0.45)] motion-reduce:transition-none motion-reduce:hover:translate-y-0";

// The animation sits on the card's surface, with a faint grid behind it. It does not lift.
const PANEL =
  "aspect-[15/4] max-h-40 w-full overflow-hidden rounded-[18px] border border-[#2C3A31] bg-[#161F19] bg-[linear-gradient(#1E2A22_1px,transparent_1px),linear-gradient(90deg,#1E2A22_1px,transparent_1px)] bg-size-[16px_16px] bg-center";

// The buttons are the same as in Projects.tsx.
const BUTTON_MINT =
  "inline-flex min-h-10 items-center rounded-[10px] bg-[#B7E4B0] px-3.5 text-sm font-semibold text-[#101712] transition-colors hover:bg-[#CDEDC7] motion-reduce:transition-none";

const BUTTON_LINE =
  "inline-flex min-h-10 items-center rounded-[10px] border border-[#3A463D] px-3.5 text-sm font-semibold text-[#F4EEDC] transition-colors hover:border-[#B7E4B0] motion-reduce:transition-none";

const LABEL = "flex flex-col gap-1.5 text-sm font-medium";

const FIELD =
  "min-h-11 w-full rounded-[10px] border border-[#2C3A31] bg-[#0F1712] px-3.5 py-2.5 text-[15px] font-normal text-[#F4EEDC] placeholder:text-[#7F8B7E] focus:border-[#B7E4B0] focus:outline-2 focus:outline-offset-1 focus:outline-[#B7E4B0]";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeToMotionSetting(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeToMotionSetting,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );
}

// Shows one frame of the animation instead of playing it.
function holdStillFrame(player: DotLottie | null) {
  if (!player) return;
  const show = () => player.setFrame(Math.round(player.totalFrames * STILL_AT));
  if (player.isLoaded) show();
  else player.addEventListener("load", show);
}

function ContactAnimation() {
  const panel = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const reduceMotion = usePrefersReducedMotion();

  // Load the player only when the panel is about to scroll into view.
  useEffect(() => {
    const node = panel.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={panel} aria-hidden="true" className={PANEL}>
      {near && (
        <DotLottieReact
          key={reduceMotion ? "still" : "moving"}
          src={ANIMATION_SRC}
          loop={!reduceMotion}
          autoplay={!reduceMotion}
          renderConfig={{ autoResize: true }}
          dotLottieRefCallback={reduceMotion ? holdStillFrame : undefined}
        />
      )}
    </div>
  );
}

function ChannelCard({ label, value, href, Icon, color }: Channel) {
  const content = (
    <>
      <span
        aria-hidden="true"
        className="grid size-10 flex-none place-items-center rounded-[10px] border border-[#2C3A31] bg-[#1E2A22]"
      >
        <Icon size={22} color={color} />
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="font-mono text-xs text-[#7F8B7E]">{label}</span>
        <span className="font-semibold wrap-anywhere">{value}</span>
      </span>
    </>
  );
  const className = `${CARD} flex items-center gap-4 px-5 py-3.5`;
  return href ? (
    <a href={href} className={className}>
      {content}
    </a>
  ) : (
    <div className={className}>{content}</div>
  );
}

type Status = "idle" | "sending" | "sent" | "failed" | "unset";

const STATUS_TEXT: Record<Status, string> = {
  idle: "",
  sending: "",
  sent: "Thanks — your message is on its way to my inbox.",
  failed: `Couldn't send it. Please email me at ${EMAIL}.`,
  unset: `This form isn't connected yet. Please email me at ${EMAIL}.`,
};

function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return; // one message at a time
    const form = event.currentTarget;
    if (!CONTACT_ENDPOINT) {
      setStatus("unset");
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!response.ok) throw new Error(`Contact API answered ${response.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-labelledby="contact-form-title"
      className={`${CARD} flex flex-col gap-4 px-6 py-[26px]`}
    >
      <h3 id="contact-form-title" className="text-[1.2rem] font-extrabold leading-tight text-[#B7E4B0]">
        Send a message
      </h3>
      <div className="grid gap-x-3.5 gap-y-4 min-[560px]:grid-cols-2">
        <label className={LABEL}>
          Name
          <input
            className={FIELD}
            type="text"
            name="name"
            autoComplete="name"
            placeholder="Your full name"
            required
          />
        </label>
        <label className={LABEL}>
          Email
          <input
            className={FIELD}
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@company.com"
            required
          />
        </label>
      </div>
      <label className={LABEL}>
        Subject
        <input className={FIELD} type="text" name="subject" placeholder="Role, project or question" />
      </label>
      <label className={LABEL}>
        Message
        <textarea
          className={`${FIELD} resize-y`}
          name="message"
          rows={10}
          placeholder="Tell me about the role or project…"
          required
        />
      </label>
      {/* aria-disabled rather than disabled, so the button keeps keyboard focus while it sends. */}
      <button
        type="submit"
        aria-disabled={status === "sending"}
        className={`${BUTTON_MINT} cursor-pointer justify-center aria-disabled:cursor-wait aria-disabled:opacity-60`}
      >
        {status === "sending" ? "Sending…" : "Send message →"}
      </button>
      <p role="status" className="text-sm text-[#A9B3A6] empty:sr-only">
        {STATUS_TEXT[status]}
      </p>
      {!STATUS_TEXT[status] && (
        <p className="font-mono text-xs text-[#7F8B7E]">Goes straight to my inbox through my own API.</p>
      )}
    </form>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="border-t border-[#2C3A31] text-[#F4EEDC]">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-10 px-6 pb-24 pt-[88px]">
        <header className="flex flex-col items-center gap-2 text-center">
          <p className="font-mono text-[13px] text-[#B7E4B0]">{"{ contact }"}</p>
          <h2 className="text-[clamp(2rem,3.6vw,3rem)] font-extrabold uppercase leading-none tracking-[-0.01em]">
            Hiring a full stack developer?
          </h2>
          <p className="max-w-[38em] text-[#A9B3A6]">
            Open to remote roles worldwide and relocation. Send a message, or reach me directly.
          </p>
        </header>

        <div className="grid items-start gap-6 min-[900px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="flex flex-col gap-3.5">
            <ContactAnimation />
            {CHANNELS.map((channel) => (
              <ChannelCard key={channel.label} {...channel} />
            ))}
            <a href={CV_HREF} target="_blank" rel="noreferrer" className={`${BUTTON_LINE} justify-center`}>
              Download CV ↓
            </a>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
