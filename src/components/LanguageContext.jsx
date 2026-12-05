import { createContext, useContext, useEffect, useState } from "react";
import translations from "../hooks/translations";

const LanguageContext = createContext(null);
const SUPPORTED = Object.keys(translations);

function getInitialLanguage() {
  try {
    const saved = localStorage.getItem("language");
    if (saved && SUPPORTED.includes(saved)) return saved;
    const browser = navigator.language?.slice(0, 2);
    if (browser === "ko") return "kr";
    if (SUPPORTED.includes(browser)) return browser;
  } catch {
    /* localStorage mavjud bo'lmasligi mumkin */
  }
  return "uz";
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(getInitialLanguage);

  const setLanguage = (code) => {
    if (!SUPPORTED.includes(code)) return;
    setLanguageState(code);
    localStorage.setItem("language", code);
  };

  useEffect(() => {
    document.documentElement.lang = language === "kr" ? "ko" : language;
  }, [language]);

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage LanguageProvider ichida ishlatilishi kerak");
  return ctx;
}

// eslint-disable-next-line react-refresh/only-export-components
export const LANGUAGES = [
  { code: "uz", label: "O‘zbek", short: "UZ", flag: "/flags/uzb.png" },
  { code: "ru", label: "Русский", short: "RU", flag: "/flags/rus.png" },
  { code: "kr", label: "한국어", short: "KR", flag: "/flags/korea.png" },
  { code: "en", label: "English", short: "EN", flag: "/flags/english.png" },
];
