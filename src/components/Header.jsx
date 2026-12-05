import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X, Home, Briefcase, User, Mail } from "lucide-react";
import LanguageDropdown from "./LanguageDropdown";
import MobilLanguageDropdown from "./MobilLanguageDropdown";
import KYLogo8 from "./Logo";
import Themes from "./Themes";
import { useLanguage } from "./LanguageContext";

const navItems = [
  { id: "home", icon: Home, to: "/" },
  { id: "about", icon: User, to: "/about" },
  { id: "portfolio", icon: Briefcase, to: "/portfolio" },
  { id: "contact", icon: Mail, to: "/contact" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { t } = useLanguage();

  // Sahifa o'qilish progressi
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || isOpen
          ? "bg-base-100/75 backdrop-blur-xl border-b border-base-content/10 shadow-lg shadow-black/5"
          : "bg-base-100/40 backdrop-blur-md border-b border-transparent"
      }`}
    >
      <nav className="my-container flex h-16 md:h-18 items-center justify-between gap-4">
        <Link to="/" viewTransition aria-label="KY.dev — home" className="shrink-0">
          <KYLogo8 className="h-8 md:h-9 w-auto" />
        </Link>

        {/* Desktop menyu */}
        <ul className="hidden md:flex items-center gap-1 p-1 rounded-2xl bg-base-200/50 border border-base-content/5">
          {navItems.map(({ id, icon: Icon, to }) => (
            <li key={id}>
              <NavLink
                to={to}
                end={to === "/"}
                viewTransition
                className={({ isActive }) =>
                  `relative flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                    isActive ? "text-base-content" : "text-base-content/60 hover:text-base-content"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-xl bg-base-100 shadow-sm border border-base-content/10"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}
                    <Icon className={`relative w-4 h-4 ${isActive ? "text-brand" : ""}`} />
                    <span className="relative">{t[id]}</span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Themes />
          <LanguageDropdown />
          <button
            type="button"
            onClick={() => setIsOpen((o) => !o)}
            aria-label={t.menu}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            className="md:hidden relative grid place-items-center w-10 h-10 rounded-xl border border-base-content/10 bg-base-200/60"
          >
            <Menu
              className={`absolute w-5 h-5 transition-all duration-300 ${
                isOpen ? "rotate-90 opacity-0" : "rotate-0 opacity-100"
              }`}
            />
            <X
              className={`absolute w-5 h-5 transition-all duration-300 ${
                isOpen ? "rotate-0 opacity-100" : "-rotate-90 opacity-0"
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobil menyu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden"
          >
            <div className="my-container pb-5 pt-2 space-y-2">
              {navItems.map(({ id, icon: Icon, to }, i) => (
                <motion.div
                  key={id}
                  initial={{ x: -16, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <NavLink
                    to={to}
                    end={to === "/"}
                    viewTransition
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${
                        isActive
                          ? "bg-brand/15 text-brand"
                          : "hover:bg-base-content/5"
                      }`
                    }
                  >
                    <Icon className="w-5 h-5" />
                    {t[id]}
                  </NavLink>
                </motion.div>
              ))}
              <div className="pt-2">
                <MobilLanguageDropdown />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll progress chizig'i */}
      <motion.div
        style={{ scaleX: progress }}
        className="absolute bottom-0 left-0 right-0 h-0.5 origin-left bg-gradient-to-r from-brand to-brand-2"
      />
    </header>
  );
}
