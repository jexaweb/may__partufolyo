import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "./LanguageContext";

const images = [
  {
    id: 1,
    src: "/flags/img1.png",
    name: "EXTREME PILOT",
    des: "Experience the thrill of extreme aviation and push the boundaries of flight",
  },
  {
    id: 2,
    src: "/flags/img2.png",
    name: "MOUNTAIN CLIMBER",
    des: "Conquer the highest peaks and challenge yourself in nature",
  },
  {
    id: 3,
    src: "/flags/img3.png",
    name: "NATURE PERFECTOR",
    des: "Discover the beauty of untouched wilderness and pristine landscapes",
  },
  {
    id: 4,
    src: "/flags/img4.png",
    name: "WILDLIFE EXPLORER",
    des: "Encounter amazing creatures in their natural habitat",
  },
  {
    id: 5,
    src: "/flags/img5.png",
    name: "ADVENTURE SEEKER",
    des: "Push your limits and explore the unknown territories",
  },
  {
    id: 6,
    src: "/flags/img6.png",
    name: "OCEAN DIVER",
    des: "Dive deep into the mysteries of the underwater world",
  },
];

const AUTOPLAY_MS = 6000;

export default function Slider() {
  const { t } = useLanguage();
  const [[index, dir], setState] = useState([0, 1]);
  const [paused, setPaused] = useState(false);

  const go = useCallback((step) => {
    setState(([i]) => [(i + step + images.length) % images.length, step]);
  }, []);

  const goTo = (i) => setState(([cur]) => [i, i > cur ? 1 : -1]);

  // Avtomatik o'tish (sichqoncha ustida bo'lsa to'xtaydi)
  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => go(1), AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [index, paused, go]);

  const current = images[index];
  const upcoming = [1, 2, 3].map((o) => images[(index + o) % images.length]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Gallery"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative w-full h-[85svh] min-h-[520px] overflow-hidden bg-black text-white outline-none"
    >
      {/* Fon rasmi (swipe bilan almashtiriladi) */}
      <AnimatePresence initial={false} custom={dir}>
        <motion.div
          key={current.id}
          custom={dir}
          initial={{ opacity: 0, scale: 1.15 }}
          animate={{ opacity: 1, scale: 1.05 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragEnd={(_, info) => {
            if (info.offset.x < -80) go(1);
            else if (info.offset.x > 80) go(-1);
          }}
          className="absolute inset-0 bg-cover bg-center cursor-grab active:cursor-grabbing"
          style={{ backgroundImage: `url(${current.src})` }}
        />
      </AnimatePresence>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/10" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/20" />

      <div className="relative z-10 my-container h-full flex flex-col justify-end pb-24 md:pb-16">
        <div className="grid md:grid-cols-[1fr_auto] gap-10 items-end">
          {/* Matn */}
          <div className="max-w-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <span className="font-mono text-sm text-brand">
                  {String(index + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
                </span>
                <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mt-2 tracking-tight">
                  {current.name}
                </h2>
                <p className="mt-4 text-base md:text-lg text-white/70">{current.des}</p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex items-center gap-3">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label={t.prev}
                className="grid place-items-center w-12 h-12 rounded-full border border-white/30 hover:bg-white hover:text-black transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label={t.next}
                className="grid place-items-center w-12 h-12 rounded-full border border-white/30 hover:bg-white hover:text-black transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Progress nuqtalari */}
              <div className="ml-4 flex gap-2">
                {images.map((img, i) => (
                  <button
                    key={img.id}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={img.name}
                    aria-current={i === index}
                    className="relative h-1.5 rounded-full bg-white/25 overflow-hidden transition-all duration-500"
                    style={{ width: i === index ? 40 : 12 }}
                  >
                    {i === index && (
                      <motion.span
                        key={`${index}-${paused}`}
                        className="absolute inset-y-0 left-0 bg-brand"
                        initial={{ width: "0%" }}
                        animate={{ width: paused ? "0%" : "100%" }}
                        transition={{ duration: paused ? 0 : AUTOPLAY_MS / 1000, ease: "linear" }}
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Keyingi slaydlar */}
          <div className="hidden md:flex gap-4">
            <AnimatePresence mode="popLayout" initial={false}>
              {upcoming.map((img, i) => (
                <motion.button
                  key={img.id}
                  type="button"
                  layout
                  initial={{ opacity: 0, x: 60 }}
                  animate={{ opacity: 1 - i * 0.2, x: 0 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => goTo(images.indexOf(img))}
                  aria-label={img.name}
                  className="relative w-36 lg:w-44 aspect-[3/4] rounded-2xl overflow-hidden bg-cover bg-center shadow-2xl ring-1 ring-white/20 hover:ring-brand transition-shadow"
                  style={{ backgroundImage: `url(${img.src})` }}
                >
                  <span className="absolute inset-x-0 bottom-0 p-3 text-left text-xs font-semibold bg-gradient-to-t from-black/80 to-transparent">
                    {img.name}
                  </span>
                </motion.button>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
