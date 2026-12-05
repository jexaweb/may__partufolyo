import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Home } from "lucide-react";
import { useLanguage } from "../components/LanguageContext";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <section className="min-h-screen grid place-items-center px-6 text-center">
      <div>
        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 120 }}
          className="font-display text-[8rem] sm:text-[11rem] font-bold leading-none text-gradient"
        >
          404
        </motion.h1>
        <h2 className="text-2xl sm:text-3xl font-bold mt-2">{t.notFound}</h2>
        <p className="mt-3 text-base-content/60 max-w-md mx-auto">{t.notFoundText}</p>
        <Link
          to="/"
          viewTransition
          className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold bg-gradient-to-r from-brand to-brand-2 text-black hover:scale-105 transition-transform"
        >
          <Home className="w-4 h-4" />
          {t.goHome}
        </Link>
      </div>
    </section>
  );
}
