import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { Diamond, Heart, Star, Instagram, ArrowRight, Menu, X } from "lucide-react";

import logo from "@/assets/urban/logo.png";
import brandVideo from "@/assets/urban/made-by-human-beings.mp4";
import step1 from "@/assets/urban/step1-girl.png";
import step2 from "@/assets/urban/step2-wallet.png";
import step3 from "@/assets/urban/step3-sourcing.png";
import step4 from "@/assets/urban/step4-distribution.png";
import plate from "@/assets/urban/plate.png";
import arrowsImage from "@/assets/urban/arrows.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Urban Projects — Turn your purchase into heart-felt meals" },
      {
        name: "description",
        content:
          "Each purchase funds fresh, nutritional meals distributed weekly with NGOs and volunteers. Redefining charity from guilt-driven to joyful giving.",
      },
      { property: "og:title", content: "The Urban Projects" },
      {
        property: "og:description",
        content: "A community of human beings turning purchases into heart-felt meals.",
      },
    ],
  }),
  component: Index,
});

const easeOut = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } },
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

function Section({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <motion.section
      id={id}
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

function Index() {
  const reduce = useReducedMotion();

  return (
    <div className="min-h-screen w-full bg-urban-bg font-body text-urban-ink antialiased">
      <div className="w-full bg-[#1f1d1d]">
        <div className="mx-auto w-full max-w-[460px] px-4 sm:max-w-[520px] sm:px-6">
          <Nav />
        </div>
      </div>
      <div className="w-full bg-urban-cream">
        <BrandPanel reduce={!!reduce} />
        <div className="mx-auto w-full max-w-[460px] px-0 pt-6 sm:max-w-[520px]">
          <HowItWorks />
        </div>
      </div>
      <div className="mx-auto w-full max-w-[460px] px-4 pb-12 sm:max-w-[520px] sm:px-6">
        <Progress />
        <MealBreakdown />
        <Mission />
        <Updates />
      </div>
      <Footer />
    </div>
  );
}

/* -------------------------------------------------- */

function Nav() {
  const [open, setOpen] = useState(false);
  const items: { label: string; to: "/" | "/volunteer"; hash?: string }[] = [
    { label: "HOME", to: "/" },
    { label: "OUR PROJECTS", to: "/", hash: "mission" },
    { label: "JOIN US GANG", to: "/volunteer" },
  ];
  return (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: easeOut }}
      className="relative z-50 py-4"
    >
      {/* Top row */}
      <div className="flex items-center justify-between gap-3">
        <Link
          to="/"
          className="flex items-center gap-2"
          onClick={() => setOpen(false)}
          aria-label="The Urban Projects — Home"
        >
          <img
            src={logo}
            alt="The Urban Projects"
            className="h-9 w-auto select-none sm:h-7"
          />
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-5 text-xs font-extrabold tracking-wider sm:flex">
          {items.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              hash={item.hash}
              className="text-white/85 transition-colors duration-300 hover:text-urban-panel"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Mobile: CTA + hamburger */}
        <div className="flex items-center gap-3 sm:hidden">
          <Link
            to="/volunteer"
            className="rounded-full bg-urban-panel px-5 py-2.5 text-[11px] font-extrabold tracking-[0.18em] text-white shadow-sm active:scale-95"
          >
            JOIN
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center text-white active:scale-95"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: easeOut }}
            className="absolute left-0 right-0 top-full mt-3 origin-top rounded-2xl bg-urban-panel/95 p-3 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.55)] ring-1 ring-white/15 backdrop-blur-md sm:hidden"
          >
            <ul className="flex flex-col gap-1">
              {items.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    hash={item.hash}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-5 py-4 text-sm font-extrabold tracking-[0.18em] text-white/90 transition-colors hover:bg-white/10 hover:text-white active:bg-white/15"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

function BrandPanel({ reduce: _reduce }: { reduce: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, ease: easeOut, delay: 0.1 }}
      className="overflow-hidden"
    >
      <video
        src={brandVideo}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="block h-auto w-full select-none"
      />
    </motion.div>
  );
}

/* -------------------------------------------------- */

type Step = {
  title: string;
  body: string;
  img: string;
  alt: string;
  side: "left" | "right";
};

const steps: Step[] = [
  {
    title: "It begins with you",
    body: "Each purchase you make helps feed someone in need.",
    img: step1,
    alt: "Person holding a donation jar",
    side: "left",
  },
  {
    title: "Your purchase funds meals",
    body: "A part of the money from your purchase goes directly into our meal fund.",
    img: step2,
    alt: "Wallet beside meal fund jar",
    side: "right",
  },
  {
    title: "Smart sourcing & Fresh cooking",
    body: "Thanks to our community members and our cost cutting measures we are able to provide fresh and nutritional meals at a reduced cost.",
    img: step3,
    alt: "Bulk rice, veggies and a fresh cooking pot",
    side: "left",
  },
  {
    title: "Weekly distribution",
    body: "The distribution of the meals will be done with the help of several NGO's and volunteers.",
    img: step4,
    alt: "Hands holding a meal tray",
    side: "right",
  },
];

function HowItWorks() {
  return (
    <Section className="mt-0">
      <div className="relative overflow-hidden rounded-t-[44px] rounded-b-3xl bg-urban-panel px-5 pb-8 pt-9 shadow-xl shadow-black/30 sm:px-7 sm:pt-10">
        <motion.div variants={fadeUp} className="flex justify-center">
          <h2 className="inline-block rounded-full bg-urban-panel-dark px-6 py-3 text-center font-display text-2xl leading-[1.05] text-white shadow-inner shadow-black/20 sm:text-3xl">
            <span className="block max-w-[18ch]">
              How your purchase gets turned into heart felt meals
            </span>
          </h2>
        </motion.div>

        {/* dotted timeline */}
        <div className="relative mt-8">
          <div
            aria-hidden
            className="absolute left-1/2 top-2 -z-0 hidden h-[calc(100%-2rem)] -translate-x-1/2 border-l-2 border-dashed border-white/40 sm:block"
          />
          <div className="space-y-7">
            {steps.map((s, i) => (
              <StepRow key={s.title} step={s} index={i} />
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div variants={fadeUp} className="mt-8 text-center">
          <p className="font-display text-2xl leading-tight text-white sm:text-3xl">
            Tired of doomscrolling?
            <br />
            Same
            <br />
            Let's help people out
          </p>
          <Link
            to="/volunteer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-extrabold tracking-wider text-urban-panel shadow-lg shadow-black/20 transition-transform duration-200 hover:-translate-y-0.5 hover:scale-[1.04] hover:shadow-xl active:scale-95"
          >
            VOLUNTEER NOW
            <ArrowRight className="size-4" />
          </Link>
        </motion.div>
      </div>
    </Section>
  );
}

function StepRow({ step, index }: { step: Step; index: number }) {
  const isLeft = step.side === "left";
  return (
    <motion.div
      variants={fadeUp}
      className="relative grid grid-cols-2 items-center gap-3 sm:gap-4"
    >
      {/* image */}
      <div className={isLeft ? "order-1" : "order-2"}>
        <motion.img
          src={step.img}
          alt={step.alt}
          loading="lazy"
          initial={{ opacity: 0, x: isLeft ? -20 : 20, rotate: isLeft ? -3 : 3 }}
          whileInView={{ opacity: 1, x: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: easeOut, delay: 0.05 * index }}
          whileHover={{ scale: 1.05, rotate: isLeft ? -2 : 2 }}
          className="mx-auto h-32 w-32 object-contain sm:h-36 sm:w-36"
        />
      </div>
      {/* text */}
      <div className={isLeft ? "order-2 text-left" : "order-1 text-right"}>
        <h3 className="text-base font-extrabold leading-tight text-white sm:text-lg">
          {step.title}
        </h3>
        <p className="mt-1.5 text-[13px] leading-snug text-white/90 sm:text-sm">
          {step.body}
        </p>
      </div>
      {/* center dot */}
      <span
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 hidden size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white ring-4 ring-urban-panel sm:block"
      />
    </motion.div>
  );
}

/* -------------------------------------------------- */

type Stat = {
  value: string;
  label: string;
  icon: React.ReactNode;
};

function Progress() {
  const stats: Stat[] = [
    {
      value: "20",
      label: "NO of meals served",
      icon: (
        <img
          src={plate}
          alt=""
          loading="lazy"
          className="h-20 w-20 object-contain drop-shadow-md"
        />
      ),
    },
    {
      value: "₹450",
      label: "Money raised",
      icon: (
        <Heart
          className="size-16 fill-white text-white drop-shadow-md"
          strokeWidth={1.5}
        />
      ),
    },
    {
      value: "500+",
      label: "Campaign target",
      icon: (
        <Star
          className="size-16 fill-yellow-300 text-yellow-300 drop-shadow-md"
          strokeWidth={1.5}
        />
      ),
    },
  ];

  return (
    <Section className="mt-12">
      <div className="rounded-3xl bg-[#2a2826] px-4 py-8 shadow-xl shadow-black/30 sm:px-6 sm:py-10">
        <motion.h2
          variants={fadeUp}
          className="text-center font-display text-4xl italic text-white sm:text-5xl"
        >
          Our Progress
        </motion.h2>
        <div className="mt-6 space-y-5">
          {stats.map((s) => (
            <motion.div
              key={s.label}
              variants={fadeUp}
              whileHover={{ y: -4, scale: 1.01 }}
              transition={{ duration: 0.3, ease: easeOut }}
              className="flex items-center justify-between gap-4 rounded-2xl bg-[#a8333f] px-6 py-5 shadow-lg shadow-black/30 ring-1 ring-white/10"
            >
              <div className="shrink-0">{s.icon}</div>
              <div className="min-w-0 text-right">
                <div className="font-display text-5xl leading-none text-white sm:text-6xl">
                  {s.value}
                </div>
                <div className="mt-1 text-sm font-bold text-white/90">{s.label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* -------------------------------------------------- */

type MealItem = {
  key: string;
  price: string;
  name: string;
  nutrition: string[];
  chip: string;
};

const mealItems: MealItem[] = [
  {
    key: "roti",
    price: "2.5₹",
    name: "Roti",
    nutrition: ["150 kcal", "5g protein", "30g carbs"],
    chip: "top-[29%] left-[0%]",
  },
  {
    key: "water",
    price: "3₹",
    name: "Water",
    nutrition: ["0 kcal", "Hydration", "Essential"],
    chip: "top-[14%] right-[2%]",
  },
  {
    key: "rice",
    price: "5₹",
    name: "Rice",
    nutrition: ["200 kcal", "4g protein", "45g carbs"],
    chip: "top-[53%] right-[-2%]",
  },
  {
    key: "sabzi",
    price: "3₹",
    name: "Sabzi",
    nutrition: ["80 kcal", "3g protein", "6g fiber"],
    chip: "bottom-[11%] left-[-3%]",
  },
  {
    key: "chutney",
    price: "1₹",
    name: "Chutney",
    nutrition: ["25 kcal", "Vitamins", "Iron"],
    chip: "bottom-[8%] left-[48%]",
  },
];



function MealBreakdown() {
  return (
    <Section className="mt-14">
      <div className="rounded-3xl bg-[#2a2826] px-4 py-8 shadow-xl shadow-black/30 sm:px-6 sm:py-10">
        <motion.h2
          variants={fadeUp}
          className="text-center font-display text-4xl italic text-white sm:text-5xl"
        >
          Meal Breakdown
        </motion.h2>

        <motion.div
          variants={fadeUp}
          className="relative mx-auto mt-6 aspect-square w-full max-w-[420px]"
        >
          {/* Custom hand-drawn arrows image */}
          <img
            src={arrowsImage}
            alt=""
            className="pointer-events-none absolute inset-0 h-full w-full object-contain"
            aria-hidden
          />

          {/* Plate */}
          <motion.img
            src={plate}
            alt="A complete meal: roti, rice, sabzi, chutney and water"
            loading="lazy"
            width={1024}
            height={1024}
            initial={{ scale: 0.85, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: easeOut }}
            className="absolute inset-[16.5%] h-[67%] w-[67%] object-contain drop-shadow-2xl"
            draggable={false}
          />

          {/* Price chips with flip-on-hover nutrition */}
          {mealItems.map((it, i) => (
            <PriceChip key={it.key} item={it} index={i} />
          ))}

          {/* Total cost heart with flip-to-nutrition */}
          <TotalHeart />
        </motion.div>
      </div>
    </Section>
  );
}


function PriceChip({ item, index }: { item: MealItem; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, ease: easeOut, delay: 0.3 + index * 0.08 }}
      className={`absolute ${item.chip} [perspective:700px]`}
    >
      <div className="group relative h-14 w-14 cursor-pointer sm:h-16 sm:w-16">
        <div className="relative h-full w-full transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d] [will-change:transform] group-hover:[transform:rotateY(180deg)_scale(1.06)]">
          {/* front: price */}
          <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/65 font-display text-lg font-bold text-urban-cream shadow-md ring-1 ring-white/10 backdrop-blur-sm [backface-visibility:hidden] sm:text-xl">
            {item.price}
          </div>
          {/* back: nutrition */}
          <div className="absolute inset-0 flex flex-col items-center justify-center rounded-full bg-urban-panel p-1 text-center font-bold leading-tight text-white shadow-lg ring-1 ring-white/20 [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <div className="font-display text-[10px] italic sm:text-[11px]">
              {item.name}
            </div>
            {item.nutrition.slice(0, 2).map((n) => (
              <div key={n} className="text-[7.5px] opacity-95 sm:text-[8px]">
                {n}
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function TotalHeart() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: easeOut, delay: 0.9, type: "spring" }}
      className="absolute -bottom-2 -right-2 h-24 w-24 [perspective:800px] sm:h-28 sm:w-28"
    >
      <div className="group relative h-full w-full cursor-pointer">
        <div className="relative h-full w-full transition-transform duration-[1300ms] ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d] [will-change:transform] group-hover:[transform:rotateY(180deg)_scale(1.04)]">
          {/* front: total cost */}
          <div className="absolute inset-0 flex items-center justify-center [backface-visibility:hidden]">
            <Heart
              className="absolute inset-0 size-full fill-urban-panel text-urban-panel drop-shadow-lg"
              strokeWidth={0}
            />
            <div className="relative text-center text-[11px] font-extrabold italic leading-tight text-white">
              Total Cost
              <div className="mt-0.5 font-display text-lg not-italic">14.5₹</div>
            </div>
          </div>
          {/* back: total nutrition */}
          <div className="absolute inset-0 flex items-center justify-center [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <Heart
              className="absolute inset-0 size-full fill-urban-panel text-urban-panel drop-shadow-lg"
              strokeWidth={0}
            />
            <div className="relative px-3 text-center text-[8.5px] font-bold leading-tight text-white">
              <div className="font-display text-[11px] italic">Nutrition</div>
              <div>~455 kcal</div>
              <div>12g protein</div>
              <div>81g carbs</div>
              <div>6g fiber</div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}




/* -------------------------------------------------- */

function Mission() {
  return (
    <Section className="mt-14" id="mission">
      <motion.h2
        variants={fadeUp}
        className="text-center font-display text-4xl italic text-urban-ink sm:text-5xl"
      >
        Our Mission
      </motion.h2>
      <motion.div
        variants={fadeUp}
        className="mt-5 rounded-3xl bg-urban-panel px-6 py-8 text-center shadow-lg shadow-black/30"
      >
        <p className="font-display text-2xl leading-snug text-white sm:text-3xl">
          To Redefine charity from guilt driven giving to joyfull giving
        </p>
      </motion.div>
    </Section>
  );
}

/* -------------------------------------------------- */

function Updates() {
  return (
    <Section className="mt-14">
      <motion.h2
        variants={fadeUp}
        className="text-center font-display text-4xl italic text-urban-ink sm:text-5xl"
      >
        For Real Time Updates
      </motion.h2>
      <motion.a
        href="#"
        variants={fadeUp}
        whileHover={{ y: -4, scale: 1.01 }}
        transition={{ duration: 0.3, ease: easeOut }}
        className="mt-5 flex aspect-square w-full items-center justify-center rounded-3xl bg-white text-urban-ink shadow-lg shadow-black/30"
      >
        <div className="flex flex-col items-center gap-3 text-center">
          <Instagram className="size-16 text-urban-panel" strokeWidth={1.5} />
          <span className="text-sm font-bold">@theurbanprojects</span>
        </div>
      </motion.a>
      <motion.p
        variants={fadeUp}
        className="mt-4 text-center text-sm font-bold text-urban-ink"
      >
        Follow Us On Instagram
      </motion.p>
    </Section>
  );
}

/* -------------------------------------------------- */

function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mt-10 w-full bg-urban-cream px-4 py-8"
    >
      <div className="mx-auto flex max-w-[460px] flex-col items-center gap-2 sm:max-w-[520px]">
        <img src={logo} alt="The Urban Projects" className="h-16 w-auto" />
        <p className="text-xs font-bold text-urban-ink/80">A community of human beings</p>
      </div>
    </motion.footer>
  );
}
