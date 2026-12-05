import { LANGUAGES, useLanguage } from "./LanguageContext";

export default function MobilLanguageDropdown() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="grid grid-cols-4 gap-2">
      {LANGUAGES.map((lang) => (
        <button
          key={lang.code}
          type="button"
          onClick={() => setLanguage(lang.code)}
          aria-pressed={lang.code === language}
          className={`flex items-center justify-center gap-2 py-2 rounded-xl text-sm font-semibold transition-colors ${
            lang.code === language
              ? "bg-brand text-black"
              : "bg-base-200 hover:bg-base-300"
          }`}
        >
          <img src={lang.flag} alt="" className="w-5 h-5 rounded-full object-cover" />
          {lang.short}
        </button>
      ))}
    </div>
  );
}
