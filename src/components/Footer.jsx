import { Link, NavLink } from "react-router-dom";
import { Github, Linkedin, Send, Mail } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import KYLogo8 from "./Logo";
import { site } from "../data/site";

const navItems = [
  { id: "home", to: "/" },
  { id: "about", to: "/about" },
  { id: "portfolio", to: "/portfolio" },
  { id: "contact", to: "/contact" },
];

const socials = [
  { href: site.socials.github, icon: Github, label: "GitHub" },
  { href: site.socials.linkedin, icon: Linkedin, label: "LinkedIn" },
  { href: site.socials.telegram, icon: Send, label: "Telegram" },
  { href: `mailto:${site.email}`, icon: Mail, label: "Email" },
];

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="relative border-t border-base-content/10 bg-base-200/40">
      <div className="my-container py-12 grid gap-10 md:grid-cols-3 items-center">
        <div className="text-center md:text-left">
          <Link to="/" viewTransition className="inline-block" aria-label="KY.dev">
            <KYLogo8 className="h-8 w-auto" />
          </Link>
          <p className="mt-3 text-sm text-base-content/60 max-w-xs mx-auto md:mx-0">{t.tile}</p>
        </div>

        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.id}
              to={item.to}
              end={item.to === "/"}
              viewTransition
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive ? "text-brand" : "text-base-content/60 hover:text-base-content"
                }`
              }
            >
              {t[item.id]}
            </NavLink>
          ))}
        </nav>

        <div className="flex justify-center md:justify-end gap-3">
          {socials.map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              aria-label={label}
              className="grid place-items-center w-10 h-10 rounded-xl border border-base-content/10 text-base-content/70 hover:text-brand hover:border-brand/50 hover:-translate-y-0.5 transition-all"
            >
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>

      <div className="border-t border-base-content/10">
        <p className="my-container py-5 text-xs text-base-content/50 text-center">
          © {new Date().getFullYear()} {site.name}. {t.rights}
        </p>
      </div>
    </footer>
  );
}
