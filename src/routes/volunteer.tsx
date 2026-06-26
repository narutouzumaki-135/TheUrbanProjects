import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, type Variants } from "framer-motion";
import { ArrowLeft, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";

import logo from "@/assets/urban/logo.png";

export const Route = createFileRoute("/volunteer")({
  head: () => ({
    meta: [
      { title: "Volunteer Inquiry — The Urban Projects" },
      {
        name: "description",
        content:
          "Join the Urban Projects volunteer gang. Cook, distribute and share heart-felt meals every week.",
      },
      { property: "og:title", content: "Volunteer with The Urban Projects" },
      {
        property: "og:description",
        content:
          "Sign up to volunteer — cook, distribute or spread the word. Every hand counts.",
      },
    ],
  }),
  component: VolunteerPage,
});

const easeOut = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } },
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const missions = [
  "Distribution Squad",
  "Kitchen Crew",
  "Sourcing & Supplies",
  "Social Media",
  "Wherever you need me",
] as const;

const schema = z.object({
  name: z.string().trim().min(1, "Tell us your name").max(80),
  email: z.string().trim().email("That email looks off").max(200),
  mission: z.enum(missions),
  why: z.string().trim().max(600).optional(),
});

function VolunteerPage() {
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check the form");
      return;
    }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 600));
    setSubmitting(false);
    toast.success("You're in the gang. We'll be in touch soon.");
    form.reset();
  }

  return (
    <div className="min-h-screen w-full bg-urban-bg font-body text-urban-ink antialiased">
      {/* Top nav strip */}
      <div className="w-full bg-[#1f1d1d]">
        <div className="mx-auto w-full max-w-[460px] px-4 sm:max-w-[520px] sm:px-6">
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: easeOut }}
            className="flex items-center gap-3 py-4 text-[11px] font-extrabold tracking-wider sm:text-xs"
          >
            <Link to="/" className="flex items-center gap-2">
              <img src={logo} alt="The Urban Projects" className="h-7 w-auto select-none" />
            </Link>
            <Link
              to="/"
              className="inline-flex items-center gap-1 text-white/85 transition-colors hover:text-urban-panel"
            >
              <ArrowLeft className="size-3.5" />
              BACK
            </Link>
            <span className="ml-auto text-urban-panel">VOLUNTEER</span>
          </motion.nav>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[460px] px-4 pb-16 pt-10 sm:max-w-[520px] sm:px-6">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="relative"
        >
          {/* JOIN THE GANG taped sticker */}
          <motion.div
            initial={{ opacity: 0, y: -12, rotate: -14 }}
            animate={{ opacity: 1, y: 0, rotate: -8 }}
            transition={{ duration: 0.5, ease: easeOut, delay: 0.15 }}
            className="absolute -left-2 -top-5 z-20 origin-bottom-left"
          >
            <div className="relative">
              <span
                aria-hidden
                className="absolute -left-2 -top-1 h-3 w-10 -rotate-6 rounded-sm bg-white/50 shadow-sm"
              />
              <span
                aria-hidden
                className="absolute -right-2 -top-1 h-3 w-10 rotate-6 rounded-sm bg-white/50 shadow-sm"
              />
              <div className="rounded-md bg-[#f5b400] px-3 py-1 font-display text-base font-bold tracking-wider text-urban-ink shadow-md ring-1 ring-black/10 sm:text-lg">
                JOIN THE GANG
              </div>
            </div>
          </motion.div>

          {/* Cream card */}
          <motion.form
            variants={fadeUp}
            onSubmit={onSubmit}
            className="relative rounded-[28px] bg-urban-cream px-5 pb-7 pt-9 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.45)] ring-1 ring-black/10 sm:px-7 sm:pt-10"
            noValidate
          >
            <h1 className="font-display text-4xl font-bold leading-none text-urban-ink sm:text-5xl">
              Volunteer Inquiry
            </h1>

            <div className="mt-6 space-y-5">
              <Field label="YOUR NAME" htmlFor="name">
                <input
                  id="name"
                  name="name"
                  required
                  maxLength={80}
                  autoComplete="name"
                  placeholder="Human Being #42"
                  className={inputCls}
                />
              </Field>

              <Field label="EMAIL ADDRESS" htmlFor="email">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  maxLength={200}
                  autoComplete="email"
                  placeholder="hello@theurbanprojects.org"
                  className={inputCls}
                />
              </Field>

              <Field label="SELECT YOUR MISSION" htmlFor="mission">
                <div className="relative">
                  <select
                    id="mission"
                    name="mission"
                    defaultValue={missions[0]}
                    className={`${inputCls} appearance-none pr-10`}
                  >
                    {missions.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                  <svg
                    aria-hidden
                    viewBox="0 0 20 20"
                    className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-urban-ink/60"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 8l5 5 5-5" />
                  </svg>
                </div>
              </Field>

              <Field label="WHY JOIN US?" htmlFor="why">
                <textarea
                  id="why"
                  name="why"
                  rows={4}
                  maxLength={600}
                  placeholder="Tell us about your superpower..."
                  className={`${inputCls} resize-none`}
                />
              </Field>
            </div>

            <motion.button
              type="submit"
              disabled={submitting}
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: easeOut }}
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-urban-panel px-7 py-4 text-sm font-extrabold tracking-[0.18em] text-white shadow-lg shadow-black/25 ring-1 ring-black/10 hover:bg-urban-panel-dark disabled:opacity-70"
            >
              {submitting ? "SENDING..." : "SUBMIT INQUIRY"}
              <Send className="size-4" />
            </motion.button>
          </motion.form>

          <motion.p
            variants={fadeUp}
            className="mt-4 text-center text-xs font-bold text-urban-ink/70"
          >
            We'll only use your details to coordinate volunteering. No spam, promise.
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
}

const inputCls =
  "w-full rounded-2xl bg-white px-4 py-3 text-sm font-bold text-urban-ink placeholder:font-normal placeholder:text-urban-ink/40 outline-none ring-1 ring-black/15 transition-all focus:ring-2 focus:ring-urban-panel";

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label
        htmlFor={htmlFor}
        className="block text-[11px] font-extrabold tracking-[0.18em] text-urban-ink/90"
      >
        {label}
      </label>
      {children}
    </div>
  );
}
