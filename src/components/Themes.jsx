import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useLanguage } from "./LanguageContext";

const getTheme = () =>
  document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";

export default function Themes() {
  const { t } = useLanguage();
  // Boshlang'ich qiymat index.html dagi skript o'rnatgan mavzudan olinadi
  const [theme, setTheme] = useState(getTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#020617" : "#ffffff");
  }, [theme]);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    // View Transitions API bo'lsa — silliq o'tish
    if (document.startViewTransition) {
      document.startViewTransition(() => setTheme(next));
    } else {
      setTheme(next);
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t.theme}
      title={t.theme}
      className="relative grid place-items-center w-10 h-10 rounded-xl border border-base-content/10 bg-base-200/60 hover:border-brand/40 transition-colors overflow-hidden"
    >
      <Sun
        className={`absolute w-5 h-5 transition-all duration-500 ${
          theme === "dark" ? "rotate-0 scale-100 opacity-100" : "rotate-90 scale-0 opacity-0"
        }`}
      />
      <Moon
        className={`absolute w-5 h-5 transition-all duration-500 ${
          theme === "light" ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
        }`}
      />
    </button>
  );
}
