import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Copy, Check, CircleCheck, CircleAlert, Github, Linkedin } from "lucide-react";
import { useLanguage } from "../components/LanguageContext";
import Reveal from "../components/Reveal";
import { site } from "../data/site";

// Xabarni yuborish: Web3Forms kaliti bo'lsa — API orqali, bo'lmasa — mailto.
async function sendMessage(_prev, formData) {
  if (formData.get("botcheck")) return { status: "success" }; // spam bot
  const name = formData.get("name");
  const email = formData.get("email");
  const message = formData.get("message");

  if (!site.web3formsKey) {
    const subject = encodeURIComponent(`Portfolio: ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    return { status: "success" };
  }

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: site.web3formsKey,
        subject: `Portfolio: ${name}`,
        name,
        email,
        message,
      }),
    });
    const data = await res.json();
    return { status: data.success ? "success" : "error" };
  } catch {
    return { status: "error" };
  }
}

function SubmitButton({ t }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="group w-full flex items-center justify-center gap-3 py-4 rounded-2xl font-semibold bg-gradient-to-r from-brand to-brand-2 text-black shadow-lg shadow-brand/20 hover:shadow-brand/40 hover:-translate-y-0.5 disabled:opacity-60 disabled:translate-y-0 transition-all"
    >
      {pending ? (
        <>
          <span className="loading loading-spinner loading-sm" />
          {t.formSending}
        </>
      ) : (
        <>
          {t.formSend}
          <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </>
      )}
    </button>
  );
}

function Field({ as = "input", name, label, ...props }) {
  const Tag = as;
  return (
    <div className="relative">
      <Tag
        id={name}
        name={name}
        placeholder=" "
        required
        className="peer w-full rounded-2xl bg-base-100/50 border border-base-content/15 px-4 pt-6 pb-2 outline-none focus:border-brand focus:ring-4 focus:ring-brand/15 transition resize-none"
        {...props}
      />
      <label
        htmlFor={name}
        className="pointer-events-none absolute left-4 top-2 text-xs text-base-content/60 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-xs peer-focus:text-brand"
      >
        {label}
      </label>
    </div>
  );
}

export default function Contact() {
  const { t } = useLanguage();
  const [state, formAction] = useActionState(sendMessage, { status: "idle" });
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard ruxsat berilmagan */
    }
  };

  const [first, ...rest] = t.contactTitle.split(" ");

  const contacts = [
    { icon: MapPin, label: t.location, color: "text-brand-2" },
    { icon: Mail, label: site.email, href: `mailto:${site.email}`, color: "text-brand", copy: true },
    { icon: Phone, label: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}`, color: "text-accent-warm" },
  ];

  return (
    <section id="contact" className="relative min-h-screen pt-32 pb-24 px-4 overflow-hidden">
      <div aria-hidden className="absolute -top-40 -left-40 w-[30rem] h-[30rem] bg-brand-2/20 rounded-full blur-[120px]" />
      <div aria-hidden className="absolute top-1/3 -right-40 w-[30rem] h-[30rem] bg-brand/15 rounded-full blur-[120px]" />

      <div className="relative max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
        <div>
          <Reveal>
            <span className="eyebrow">{t.contact}</span>
            <h1 className="font-display text-5xl sm:text-6xl font-bold mt-4 mb-6 leading-tight tracking-tight">
              {first} <span className="text-gradient">{rest.join(" ")}</span>
            </h1>
            <p className="text-lg text-base-content/70 mb-10 max-w-md">{t.contactDesc}</p>
          </Reveal>

          <ul className="space-y-3">
            {contacts.map(({ icon: Icon, label, href, color, copy }, i) => (
              <Reveal as="li" key={label} delay={0.1 * i}>
                <div className="flex items-center gap-4 p-4 rounded-2xl glass">
                  <span className={`grid place-items-center w-11 h-11 rounded-xl bg-base-content/5 ${color}`}>
                    <Icon className="w-5 h-5" />
                  </span>
                  {href ? (
                    <a href={href} className="flex-1 font-medium hover:text-brand transition-colors break-all">
                      {label}
                    </a>
                  ) : (
                    <span className="flex-1 font-medium">{label}</span>
                  )}
                  {copy && (
                    <button
                      type="button"
                      onClick={copyEmail}
                      aria-label={t.copy}
                      title={copied ? t.copied : t.copy}
                      className="grid place-items-center w-9 h-9 rounded-lg hover:bg-base-content/10 transition-colors"
                    >
                      {copied ? <Check className="w-4 h-4 text-brand" /> : <Copy className="w-4 h-4" />}
                    </button>
                  )}
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.3} className="mt-8 flex gap-3">
            {[
              { href: site.socials.github, icon: Github, label: "GitHub" },
              { href: site.socials.linkedin, icon: Linkedin, label: "LinkedIn" },
              { href: site.socials.telegram, icon: Send, label: "Telegram" },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid place-items-center w-12 h-12 rounded-xl border border-base-content/10 hover:text-brand hover:border-brand/50 hover:-translate-y-0.5 transition-all"
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <form action={formAction} className="glass rounded-3xl p-6 sm:p-10 shadow-2xl space-y-5">
            {/* Spam botlar uchun yashirin maydon */}
            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

            <Field name="name" label={t.formName} autoComplete="name" />
            <Field name="email" type="email" label={t.formEmail} autoComplete="email" />
            <Field as="textarea" name="message" rows={5} label={t.formMessage} />

            <SubmitButton t={t} />

            <AnimatePresence mode="wait">
              {state.status !== "idle" && (
                <motion.p
                  key={state.status}
                  role="status"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`flex items-center gap-2 text-sm font-medium ${
                    state.status === "success" ? "text-success" : "text-error"
                  }`}
                >
                  {state.status === "success" ? (
                    <CircleCheck className="w-4 h-4" />
                  ) : (
                    <CircleAlert className="w-4 h-4" />
                  )}
                  {state.status === "success" ? t.formSuccess : t.formError}
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
