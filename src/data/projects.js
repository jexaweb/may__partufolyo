// Loyihalaringizni shu yerga qo'shing. Har bir loyiha avtomatik ravishda
// Portfolio sahifasida karta bo'lib chiqadi, `tags` bo'yicha filtrlanadi.
//
// {
//   id: "unique-id",
//   title: "Loyiha nomi",
//   description: { uz: "...", ru: "...", kr: "...", en: "..." },
//   image: "/projects/rasm.webp",   // public/projects/ papkasiga joylang
//   tags: ["React", "Tailwind"],
//   demo: "https://...",            // ixtiyoriy
//   code: "https://github.com/...", // ixtiyoriy
// }

export const projects = [
  {
    id: "portfolio",
    title: "KY.dev Portfolio",
    description: {
      uz: "Shaxsiy portfolio sayti: 4 tilli interfeys, yorug‘/qorong‘i mavzu, Three.js effektlari va silliq animatsiyalar.",
      ru: "Личный сайт-портфолио: интерфейс на 4 языках, светлая/тёмная тема, эффекты Three.js и плавные анимации.",
      kr: "개인 포트폴리오 사이트: 4개 언어 인터페이스, 라이트/다크 테마, Three.js 효과와 부드러운 애니메이션.",
      en: "Personal portfolio site: 4-language UI, light/dark theme, Three.js effects and smooth animations.",
    },
    image: "/flags/bg-logo.png",
    tags: ["React", "Tailwind", "Three.js", "Framer Motion"],
    demo: "/",
    code: "https://github.com/",
  },
];
