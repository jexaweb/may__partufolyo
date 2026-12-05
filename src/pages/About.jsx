// src/pages/About.jsx
import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { useLanguage } from "../components/LanguageContext";
import Reveal from "../components/Reveal";

const items = [
  { id: 1, title: "Najot Ta'lim", period: "2025", img: "/my-najot-talim.jpg", descKey: "myDesc" },
  { id: 2, title: "Korea Yong In University", period: "2018 — 2024", img: "/kor-unv.jpg", descKey: "myKor" },
  { id: 3, title: "Uzbekistan Transport Kolleji", period: "2015 — 2017", img: "/my-kol.jpg", descKey: "myKol" },
  { id: 4, title: "Uzbekistan Maktab", period: "2005 — 2015", img: "/my-mok.jpg", descKey: "myMak" },
];

function TimelineItem({ item, index, t }) {
  const reversed = index % 2 === 1;
  return (
    <div className="relative grid md:grid-cols-2 gap-8 md:gap-16 items-center">
      {/* Markaziy nuqta */}
      <span className="absolute left-4 md:left-1/2 top-8 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 z-10 grid place-items-center w-9 h-9 rounded-full bg-base-100 border-2 border-brand shadow-[0_0_20px] shadow-brand/40">
        <GraduationCap className="w-4 h-4 text-brand" />
      </span>

      <Reveal
        y={60}
        className={`pl-14 md:pl-0 ${reversed ? "md:order-2" : ""}`}
      >
        <div className="group overflow-hidden rounded-3xl shadow-2xl">
          <img
            src={item.img}
            alt={item.title}
            loading="lazy"
            decoding="async"
            className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
      </Reveal>

      <Reveal
        y={60}
        delay={0.15}
        className={`pl-14 md:pl-0 ${reversed ? "md:order-1 md:text-right" : ""}`}
      >
        <span className="inline-block px-3 py-1 rounded-full text-sm font-mono font-semibold bg-brand/10 text-brand border border-brand/20">
          {item.period}
        </span>
        <h3 className="font-display text-2xl sm:text-3xl font-bold mt-4">{item.title}</h3>
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-base-content/70">
          {t[item.descKey]}
        </p>
      </Reveal>
    </div>
  );
}

export default function About() {
  const { t } = useLanguage();
  const heroRef = useRef(null);
  const timelineRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ["start center", "end center"],
  });

  const lineScale = useSpring(timelineProgress, { stiffness: 100, damping: 30 });
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "300%"]);
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <>
      <section
        className="parallax"
        ref={heroRef}
        style={{ background: "linear-gradient(18deg, #111132, #505064)" }}
      >
        <motion.h1 style={{ y: yText }} className="font-display font-bold tracking-tight">
          {t.aboutme}
        </motion.h1>
        <div className="mountains" />
        <motion.div style={{ y: yBg }} className="planets" />
        <motion.div style={{ x: yBg }} className="stars" />
      </section>

      <section className="py-24 relative">
        <div className="my-container">
          <Reveal className="text-center mb-20">
            <span className="eyebrow">{t.about}</span>
            <h2 className="section-title mt-3">{t.aboutme}</h2>
            <p className="mt-6 max-w-3xl mx-auto text-lg text-base-content/70 leading-relaxed">
              {t.hello}
            </p>
          </Reveal>

          <div ref={timelineRef} className="relative space-y-24">
            {/* Timeline chizig'i: scroll bilan to'ladi */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 bg-base-content/10 rounded-full overflow-hidden">
              <motion.div
                style={{ scaleY: lineScale }}
                className="w-full h-full origin-top bg-gradient-to-b from-brand to-brand-2"
              />
            </div>

            {items.map((item, index) => (
              <TimelineItem key={item.id} item={item} index={index} t={t} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
