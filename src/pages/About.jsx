// src/pages/Home.jsx
import { useLanguage } from "../components/LanguageContext";
import translations from "../hooks/translations";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";

const items = [
  {
    id: 1,
    myTitle: "Najot Ta'lim 2025",
    img: "/my-najot-talim.jpg",
    descKey: "myDesc",
  },
  {
    id: 2,
    myTitle: "Korea Yong In University 2018~2024",
    img: "/kor-unv.jpg",
    descKey: "myKor",
  },
  {
    id: 3,
    myTitle: "Uzbekistan Transport Kolleji 2015~2017",
    img: "/my-kol.jpg",
    descKey: "myKol",
  },
  {
    id: 4,
    myTitle: "Uzbekistan Maktab 2005~2015",
    img: "/my-mok.jpg",
    descKey: "myMak",
  },
];

const Single = ({ item, t }) => {
  return (
    <section className="my-10 flex flex-col lg:flex-row items-center justify-center gap-10 px-5 lg:px-20">
      <img
        src={item.img}
        alt={item.myTitle}
        className="w-full sm:w-3/4 md:w-1/2 lg:w-[400px] h-auto object-cover rounded-xl shadow-lg"
      />
      <div className="text-center lg:text-left mt-6 lg:mt-0 max-w-xl">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-4">
          {item.myTitle}
        </h2>
        <p className="text-sm sm:text-base md:text-lg leading-relaxed">
          {t[item.descKey]}
        </p>
      </div>
    </section>
  );
};

export default function About({ type }) {
  const { language } = useLanguage();
  const t = translations[language];
  const ref = useRef();
  const refa = useRef();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const { scrollYProgress: progress } = useScroll({
    target: refa,
    offset: ["start end", "end start"],
  });

  const scaleX = useSpring(progress, {
    stiffness: 100,
    damping: 30,
  });

  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "500%"]);
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <>
      <div
        className="parallax"
        ref={ref}
        style={{
          background:
            type === "services"
              ? "linear-gradient(18deg, #111132, #0c0c1d)"
              : "linear-gradient(18deg, #111132, #505064)",
        }}
      >
        <motion.h1 style={{ y: yText }}>{t.aboutme}</motion.h1>
        <motion.div className="mountains"></motion.div>
        <motion.div style={{ y: yBg }} className="planets"></motion.div>
        <motion.div style={{ x: yBg }} className="stars"></motion.div>
      </div>

      <div className="portfolio pt-10" ref={refa}>
        <motion.div className="progress-vertical">
          <motion.div
            className="progressBar-vertical"
            style={{ scaleY: scaleX }}
          ></motion.div>
        </motion.div>

        <motion.h1
          className=" text-6xl font-bold mb-10 text-center tracking-wide"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {t.aboutme}
        </motion.h1>

        {items.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: index * 0.15,
              ease: [0.25, 1, 0.5, 1],
            }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <Single item={item} t={t} />
          </motion.div>
        ))}
      </div>
    </>
  );
}
