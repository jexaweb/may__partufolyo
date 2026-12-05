// src/pages/Portfolio.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Github, Plus } from "lucide-react";
import Beams from "../components/Beams";
import { useLanguage } from "../components/LanguageContext";
import { projects } from "../data/projects";

function ProjectCard({ project, language, t }) {
  const isExternal = project.demo?.startsWith("http");
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-base-content/10 bg-base-200/50 hover:border-brand/40 hover:shadow-2xl hover:shadow-brand/10 transition-[border-color,box-shadow] duration-300"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-base-300">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-base-200/90 to-transparent opacity-60" />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-bold">{project.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-base-content/70">
          {project.description[language] ?? project.description.en}
        </p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li key={tag} className="px-2.5 py-1 rounded-lg text-xs font-medium bg-base-content/5 border border-base-content/10">
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex gap-3">
          {project.demo &&
            (isExternal ? (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold bg-brand text-black hover:bg-brand-2 transition-colors"
              >
                {t.liveDemo} <ArrowUpRight className="w-4 h-4" />
              </a>
            ) : (
              <Link
                to={project.demo}
                viewTransition
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold bg-brand text-black hover:bg-brand-2 transition-colors"
              >
                {t.liveDemo} <ArrowUpRight className="w-4 h-4" />
              </Link>
            ))}
          {project.code && (
            <a
              href={project.code}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold border border-base-content/15 hover:border-brand/50 transition-colors"
            >
              <Github className="w-4 h-4" /> {t.sourceCode}
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Portfolio() {
  const { language, t } = useLanguage();
  const [filter, setFilter] = useState("all");

  const tags = ["all", ...new Set(projects.flatMap((p) => p.tags))];
  const visible = filter === "all" ? projects : projects.filter((p) => p.tags.includes(filter));

  return (
    <>
      <section className="relative h-[75svh] min-h-[480px] overflow-hidden bg-black">
        <Beams
          beamWidth={2}
          beamHeight={15}
          beamNumber={12}
          lightColor="#ffffff"
          speed={2}
          noiseIntensity={1.75}
          scale={0.2}
          rotation={0}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-base-100" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="eyebrow"
          >
            {t.portfolio}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="font-display mt-4 text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white drop-shadow-lg"
          >
            {t.prtfol}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-4 text-lg text-white/70"
          >
            {t.projectsDesc}
          </motion.p>
        </div>
      </section>

      <section className="my-container pb-24 pt-6 relative">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
          <h2 className="section-title !text-3xl sm:!text-4xl">{t.projectsTitle}</h2>

          {/* Filtr */}
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setFilter(tag)}
                aria-pressed={filter === tag}
                className={`relative px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                  filter === tag ? "text-black" : "text-base-content/70 hover:text-base-content bg-base-200/60"
                }`}
              >
                {filter === tag && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 rounded-xl bg-brand"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative">{tag === "all" ? t.filterAll : tag}</span>
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <ProjectCard key={project.id} project={project} language={language} t={t} />
            ))}
          </AnimatePresence>

          {/* "Keyingi loyiha" kartasi */}
          <motion.div layout>
            <Link
              to="/contact"
              viewTransition
              className="group h-full min-h-[320px] flex flex-col items-center justify-center gap-4 rounded-3xl border-2 border-dashed border-base-content/15 hover:border-brand/60 text-center p-8 transition-colors"
            >
              <span className="grid place-items-center w-14 h-14 rounded-2xl bg-brand/10 text-brand group-hover:scale-110 group-hover:rotate-90 transition-transform duration-500">
                <Plus className="w-6 h-6" />
              </span>
              <span className="font-display text-xl font-bold">{t.ctaTitle}</span>
              <span className="text-sm text-base-content/60 max-w-xs">{t.ctaText}</span>
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}
