const PLAY_URL = "https://play.google.com/store/apps/details?id=com.anfka.carsim";

const I18N = {
  uz: {
    skip: "Asosiy qismga o'tish",
    navPlay: "O'yin",
    navModes: "Rejimlar",
    navCity: "Shahar",
    navSupport: "Yordam",
    navPrivacy: "Maxfiylik",
    menu: "Menyu",
    kicker: "Google Play · Android",
    title: "Drive a Car",
    lead: "O'zbekistondan ilhomlangan ochiq 3D shaharda rulga o'tiring. Oddiy sedandan boshlang, ish oling, pul ishlang va garajingizni to'ldiring.",
    play: "Google Play'dan yuklab olish",
    more: "O'yin haqida",
    statCars: "18 mashina",
    statCarsHint: "Hajmi, kuchi va boshqaruvi har xil",
    statOffline: "Oflayn",
    statOfflineHint: "Internetsiz ham o'ynaladi",
    statLang: "O'zbek tili",
    statLangHint: "O'yin ichidagi til",
    statAge: "Hamma uchun",
    statAgeHint: "Google Play reytingi",
    modesTitle: "Qanday o'ynaysiz",
    modesLead: "Erkin haydash, ish va poyga — bitta shaharda.",
    mode1: "Erkin haydash",
    mode1d: "Shaharni o'z sur'atingizda aylanib chiqing.",
    mode2: "Taksi",
    mode2d: "Yo'lovchini oling va manzilga o'z vaqtida yetkazing.",
    mode3: "Yuk",
    mode3d: "Yukni orting va shikastlamasdan yetkazing.",
    mode4: "Poyga",
    mode4d: "Vaqt tugashidan oldin barcha nazorat nuqtalaridan o'ting.",
    driveTitle: "Haydash",
    driveLead: "Avtomat yoki mexanika, yoqilg'i, shikast va ta'mirlash — yo'l qoidalari bilan.",
    drive1: "Avtomat yoki mexanik uzatma",
    drive2: "Yoqilg'i, shikast va ta'mirlash",
    drive3: "Svetofor, tezlik kameralari va jarimalar",
    drive4: "Bir necha kamera, jumladan kabina ko'rinishi",
    cityTitle: "Jonli shahar",
    cityLead: "Transport va piyodalar, kun va tun, tanish joylar.",
    place1: "Bozor",
    place2: "Bog'",
    place3: "Temir yo'l vokzali",
    place4: "Stadion",
    progressTitle: "Taraqqiyot",
    progressLead: "Mashina tanlang, rangini o'zgartiring, daraja va reytingni oshiring.",
    prog1: "18 ta mashina: o'lcham, quvvat va boshqaruv farq qiladi",
    prog2: "Bo'yoq rangini tanlash",
    prog3: "Daraja va reyting daromadni oshiradi",
    prog4: "Past, o'rta va yuqori grafika sozlamalari",
    ctaTitle: "Rul sizniki",
    ctaLead: "Drive a Car hozir Google Play'da. Internetsiz, reklamasiz joriy versiya.",
    footer: "Komil Usmonqulov (Anfka) · com.anfka.carsim",
    supportTitle: "Yordam",
    supportLead: "Savol, xato yoki taklif bo'lsa, yozing. Javob shu pochtaga keladi.",
    email: "Email orqali yozish",
    faq1: "O'yin internetsiz ishlaydimi?",
    faq1a: "Ha. Drive a Car oflayn ishlaydi.",
    faq2: "O'yin tili qaysi?",
    faq2a: "O'yin ichidagi til — o'zbekcha.",
    faq3: "Natijalarim qayerda saqlanadi?",
    faq3a: "Pul, daraja, reyting, mashinalar va sozlamalar qurilmangizda saqlanadi. Ularni o'chirish uchun ilova ma'lumotlarini tozalang yoki o'yinni o'chirib tashlang.",
    faq4: "Reklama bormi?",
    faq4a: "Hozirgi versiyada reklama, hisobga kirish va analitika yo'q.",
    privacyTitle: "Maxfiylik siyosati",
    privacyLead: "Google Play'dagi CarSim / Drive a Car o'yini uchun maxfiylik siyosati.",
    back: "Bosh sahifa"
  },
  en: {
    skip: "Skip to content",
    navPlay: "Game",
    navModes: "Modes",
    navCity: "City",
    navSupport: "Support",
    navPrivacy: "Privacy",
    menu: "Menu",
    kicker: "Google Play · Android",
    title: "Drive a Car",
    lead: "Get behind the wheel in an open 3D city inspired by Uzbekistan. Start with a modest sedan, take on jobs, earn in-game money and build up your garage.",
    play: "Get it on Google Play",
    more: "About the game",
    statCars: "18 cars",
    statCarsHint: "Different size, power and handling",
    statOffline: "Offline",
    statOfflineHint: "Play without an internet connection",
    statLang: "Uzbek",
    statLangHint: "In-game language",
    statAge: "Everyone",
    statAgeHint: "Google Play rating",
    modesTitle: "Ways to play",
    modesLead: "Free drive, jobs and races in one city.",
    mode1: "Free drive",
    mode1d: "Explore the city at your own pace.",
    mode2: "Taxi",
    mode2d: "Pick up passengers and get them there on time.",
    mode3: "Cargo",
    mode3d: "Load goods and deliver them without damage.",
    mode4: "Races",
    mode4d: "Pass every checkpoint before time runs out.",
    driveTitle: "Driving",
    driveLead: "Automatic or manual gearbox, fuel, damage and repairs, plus road rules.",
    drive1: "Automatic or manual gearbox",
    drive2: "Fuel, damage and repairs",
    drive3: "Traffic lights, speed cameras and fines",
    drive4: "Several camera views, including the cockpit",
    cityTitle: "A living city",
    cityLead: "Traffic and pedestrians, day and night, and familiar landmarks.",
    place1: "Bazaar",
    place2: "Park",
    place3: "Railway station",
    place4: "Stadium",
    progressTitle: "Progress",
    progressLead: "Choose a car, pick a paint colour, and raise your level and rating.",
    prog1: "18 cars with different size, power and handling",
    prog2: "Choose the paint colour",
    prog3: "Level and rating raise your earnings",
    prog4: "Low, medium and high graphics settings",
    ctaTitle: "The wheel is yours",
    ctaLead: "Drive a Car is on Google Play. The current version works offline and has no ads.",
    footer: "Komil Usmonqulov (Anfka) · com.anfka.carsim",
    supportTitle: "Support",
    supportLead: "Questions, bugs or ideas: write to the support email.",
    email: "Email support",
    faq1: "Does the game work offline?",
    faq1a: "Yes. Drive a Car works offline.",
    faq2: "What language is the game in?",
    faq2a: "The in-game language is Uzbek.",
    faq3: "Where is my progress saved?",
    faq3a: "Money, level, rating, cars and settings stay on your device. Clear the app data or uninstall the game to delete them.",
    faq4: "Does the game have ads?",
    faq4a: "The current version has no ads, no account sign-in and no analytics.",
    privacyTitle: "Privacy Policy",
    privacyLead: "Privacy policy for the CarSim / Drive a Car game on Google Play.",
    back: "Home"
  }
};

function currentLang() {
  const saved = localStorage.getItem("carsim-lang");
  if (saved === "uz" || saved === "en") return saved;
  return "uz";
}

function applyLang(lang) {
  const dict = I18N[lang] || I18N.uz;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria");
    if (dict[key]) el.setAttribute("aria-label", dict[key]);
  });
  document.querySelectorAll(".lang button").forEach((btn) => {
    btn.setAttribute("aria-pressed", btn.dataset.lang === lang ? "true" : "false");
  });
  localStorage.setItem("carsim-lang", lang);
}

document.addEventListener("DOMContentLoaded", () => {
  applyLang(currentLang());
  document.querySelectorAll(".lang button").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang));
  });
  const menuBtn = document.querySelector(".menu-btn");
  const nav = document.querySelector(".nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => nav.classList.remove("open"));
    });
  }
  document.querySelectorAll("[data-play]").forEach((el) => {
    el.setAttribute("href", PLAY_URL);
  });
});
