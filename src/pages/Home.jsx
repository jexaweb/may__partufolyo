// src/pages/Home.jsx
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, ArrowDown, Github, Linkedin, Send, Sparkles } from "lucide-react";
import { useLanguage } from "../components/LanguageContext";
import TechStack from "../components/Motia";
import Slider from "../components/Slider";
import Reveal from "../components/Reveal";
import CountUp from "../components/CountUp";
import { site } from "../data/site";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.1 + i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
};

const socials = [
  { href: site.socials.github, icon: Github, label: "GitHub" },
  { href: site.socials.linkedin, icon: Linkedin, label: "LinkedIn" },
  { href: site.socials.telegram, icon: Send, label: "Telegram" },
];

function Hero() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} aria-label="Hero" className="relative overflow-hidden min-h-[100svh] flex items-center">
      {/* Fon: grid + yorug'lik */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(currentColor_1px,transparent_1px),linear-gradient(90deg,currentColor_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        <div className="absolute -top-32 -left-32 w-[28rem] h-[28rem] rounded-full bg-brand/20 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[32rem] h-[32rem] rounded-full bg-brand-2/20 blur-[140px]" />
      </div>

      <div className="my-container w-full pt-28 pb-16 grid md:grid-cols-2 items-center gap-12">
        {/* Matn */}
        <motion.div style={{ y: textY, opacity }} className="text-center md:text-left order-2 md:order-1">
          <motion.span
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 rounded-full border border-brand/30 bg-brand/10 text-sm font-medium"
          >
            <span className="relative flex w-2 h-2">
              <span className="absolute inline-flex w-full h-full rounded-full bg-brand opacity-75 animate-ping" />
              <span className="relative inline-flex w-2 h-2 rounded-full bg-brand" />
            </span>
            {t.available}
          </motion.span>

          <motion.p variants={fadeUp} initial="hidden" animate="show" custom={1} className="text-2xl md:text-3xl font-semibold text-base-content/70">
            {t.welcome} 👋
          </motion.p>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] tracking-tight mt-2"
          >
            <span className="text-gradient">{t.description}</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-6 text-lg md:text-xl text-base-content/70 max-w-xl mx-auto md:mx-0"
          >
            {t.tile}
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={4}
            className="mt-8 flex flex-wrap gap-3 justify-center md:justify-start"
          >
            <Link
              to="/contact"
              viewTransition
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-semibold bg-gradient-to-r from-brand to-brand-2 text-black shadow-lg shadow-brand/25 hover:shadow-brand/40 hover:-translate-y-0.5 transition-all"
            >
              {t.contactMe}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/portfolio"
              viewTransition
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-semibold border border-base-content/15 hover:border-brand/50 hover:bg-base-content/5 transition-all"
            >
              {t.viewWork}
            </Link>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={5}
            className="mt-8 flex gap-3 justify-center md:justify-start"
          >
            {socials.map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid place-items-center w-11 h-11 rounded-xl border border-base-content/10 text-base-content/70 hover:text-brand hover:border-brand/50 hover:-translate-y-0.5 transition-all"
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* Rasm */}
        <motion.div
          style={{ y: imgY }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-1 md:order-2 mx-auto w-[260px] sm:w-[340px] lg:w-[440px] aspect-square"
        >
          {/* Aylanuvchi gradient halqa */}
          <motion.div
            aria-hidden
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full p-[3px] bg-[conic-gradient(from_0deg,var(--color-brand),transparent_30%,var(--color-brand-2),transparent_70%,var(--color-brand))]"
          >
            <div className="w-full h-full rounded-full bg-base-100" />
          </motion.div>
          <div className="absolute inset-4 rounded-full bg-gradient-to-br from-brand/25 via-base-200 to-brand-2/25" />
          <img
            src="/mi.png"
            alt={site.name}
            fetchPriority="high"
            decoding="async"
            className="absolute inset-x-0 bottom-0 mx-auto h-[115%] w-auto object-contain object-bottom drop-shadow-[0_0_40px_rgba(0,255,157,0.15)] [mask-image:linear-gradient(to_bottom,black_78%,transparent)]"
          />

          {/* Suzuvchi belgi */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-2 sm:-left-6 top-1/4 glass rounded-2xl px-4 py-3 shadow-xl flex items-center gap-2 text-sm font-semibold"
          >
            <Sparkles className="w-4 h-4 text-brand" /> React · Tailwind
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        style={{ opacity }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-xs text-base-content/50"
      >
        {t.scrollDown}
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
          <ArrowDown className="w-4 h-4" />
        </motion.span>
      </motion.div>
    </section>
  );
}

function Stats() {
  const { t } = useLanguage();
  const stats = [
    { value: 2, suffix: "+", label: t.statExp },
    { value: 6, suffix: "", label: t.statKorea },
    { value: 4, suffix: "", label: t.statUni },
  ];
  return (
    <section className="my-container -mt-6">
      <div className="grid grid-cols-3 gap-3 sm:gap-6">
        {stats.map((s, i) => (
          <Reveal key={i} delay={i * 0.1} className="glass rounded-3xl p-5 sm:p-8 text-center">
            <div className="font-display text-3xl sm:text-5xl font-bold text-gradient">
              <CountUp to={s.value} suffix={s.suffix} />
            </div>
            <p className="mt-2 text-xs sm:text-sm text-base-content/60">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Tech() {
  const { t } = useLanguage();
  return (
    <section className="py-24">
      <div className="my-container">
        <Reveal className="mb-10 text-center">
          <span className="eyebrow">{t.techStackDesc}</span>
          <h2 className="section-title mt-3">{t.techStack}</h2>
        </Reveal>
      </div>
      <TechStack />
    </section>
  );
}

function AboutPreview() {
  const { t } = useLanguage();
  return (
    <section className="relative overflow-hidden py-24">
      <div aria-hidden className="pointer-events-none absolute -right-40 top-1/2 -translate-y-1/2 w-[40rem] h-[40rem] rounded-full border-[60px] border-transparent border-t-accent-warm/70 border-r-accent-warm/70 rotate-45 opacity-60" />
      <div aria-hidden className="pointer-events-none absolute -right-20 top-1/2 -translate-y-1/3 w-[30rem] h-[30rem] rounded-full border-[50px] border-transparent border-b-brand-2/60 border-l-brand-2/60 rotate-45 opacity-60" />

      <div className="my-container relative grid lg:grid-cols-2 gap-14 items-center">
        <div className="relative h-[460px] sm:h-[520px]">
          <Reveal className="absolute left-0 top-0 w-[75%] h-[78%]">
            <img
              src="/flags/mi-about.jpg"
              alt={site.name}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover rounded-3xl shadow-2xl"
            />
          </Reveal>
          <Reveal delay={0.2} className="absolute right-0 bottom-0 w-[55%] h-[45%]">
            <img
              src="/flags/about-bg.jpg"
              alt=""
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover rounded-3xl shadow-2xl ring-8 ring-base-100"
            />
          </Reveal>
        </div>

        <div>
          <Reveal>
            <span className="eyebrow">— {t.about}</span>
            <h2 className="section-title mt-3 mb-8">{t.aboutme}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-lg leading-relaxed text-base-content/75">{t.hello}</p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-5 text-lg leading-relaxed text-base-content/75">{t.prect}</p>
          </Reveal>
          <Reveal delay={0.3}>
            <Link
              to="/about"
              viewTransition
              className="group mt-8 inline-flex items-center gap-2 font-semibold text-brand"
            >
              {t.seeMore}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function CTA() {
  const { t } = useLanguage();
  return (
    <section className="my-container py-24">
      <Reveal className="relative overflow-hidden rounded-[2rem] p-10 sm:p-16 text-center bg-gradient-to-br from-brand/20 via-base-200 to-brand-2/20 border border-base-content/10">
        <div aria-hidden className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-brand/30 blur-[100px]" />
        <h2 className="relative section-title">{t.ctaTitle}</h2>
        <p className="relative mt-4 text-lg text-base-content/70 max-w-xl mx-auto">{t.ctaText}</p>
        <Link
          to="/contact"
          viewTransition
          className="relative group mt-8 inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold bg-base-content text-base-100 hover:scale-105 transition-transform"
        >
          {t.contactMe}
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </Reveal>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Tech />
      <AboutPreview />
      <Slider />
      <CTA />
    </>
  );
}
