// Shaxsiy ma'lumotlar bitta joyda — o'zgartirish uchun faqat shu faylni tahrirlang.
export const site = {
  name: "Kamoliddin Yursunov",
  email: "jehayun82@gmail.com",
  phone: "+998 95 014 15 96",
  socials: {
    github: "https://github.com/",
    linkedin: "https://www.linkedin.com/in/kamoliddin-yursunov-372b6b354/",
    telegram: "https://t.me/jexa9",
  },
  // https://web3forms.com dan bepul kalit oling va .env faylga yozing:
  // VITE_WEB3FORMS_KEY=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
  // Kalit bo'lmasa, forma foydalanuvchining pochta ilovasini ochadi (mailto).
  web3formsKey: import.meta.env.VITE_WEB3FORMS_KEY,
};
