const PLAY_URL = "https://play.google.com/store/apps/details?id=com.anfka.carsim";

const I18N = {
  uz: {
    skip: "Asosiy qismga o'tish",
    navModes: "Rejimlar",
    navDrive: "Haydash",
    navCity: "Shahar",
    navGarage: "Garaj",
    navSupport: "Yordam",
    navPrivacy: "Maxfiylik",
    menu: "Menyu",
    kicker: "Google Play · Android · Oflayn",
    lead: "O'zbekistondan ilhomlangan ochiq 3D shaharda rulga o'tiring. Oddiy sedandan boshlang, ish oling, pul ishlang va garajingizni to'ldiring.",
    play: "Google Play'dan yuklab olish",
    more: "Yo'lga chiqish",
    scroll: "Pastga suring",
    garageSign: "GARAJ",
    loadKicker: "Birinchi buyurtma",
    loadTitle: "Yukni orting",
    giant: "O'YIN REJIMLARI",
    kmh: "km/soat",
    statCars: "mashina",
    statModes: "o'yin rejimi",
    statOffline: "Oflayn",
    statOfflineHint: "internetsiz o'ynaladi",
    statLang: "O'zbekcha",
    statLangHint: "o'yin tili",
    modesTitle1: "Har bir yo'l",
    modesTitle2: "yangi imkoniyat.",
    modesLead: "Erkin haydash, taksi, yuk tashish va poyga — hammasi bitta shaharda. Ish bajaring, o'yin pulini ishlang va garajingizni kengaytiring.",
    mode1: "Erkin haydash",
    mode1d: "Shaharni o'z sur'atingizda aylanib chiqing.",
    mode2: "Taksi",
    mode2d: "Yo'lovchini oling va manzilga o'z vaqtida yetkazing.",
    mode3: "Yuk tashish",
    mode3d: "Yukni orting va shikastlamasdan yetkazing.",
    mode4: "Poyga",
    mode4d: "Vaqt tugashidan oldin barcha nazorat nuqtalaridan o'ting.",
    driveTitle1: "Haqiqiy haydash",
    driveTitle2: "har bir burilishda",
    driveLead: "Uzatmani o'zingiz tanlang, yoqilg'ini kuzating va yo'l qoidalariga amal qiling.",
    drive1: "Uzatmalar qutisi",
    drive1d: "Avtomat yoki mexanik uzatmani tanlang.",
    drive2: "Yoqilg'i va ta'mir",
    drive2d: "Yoqilg'i sarflanadi, mashina shikastlanadi va uni ta'mirlash kerak.",
    drive3: "Yo'l qoidalari",
    drive3d: "Svetoforlar, tezlik kameralari va jarimalar.",
    drive4: "Kamera ko'rinishlari",
    drive4d: "Bir necha kamera, jumladan kabina ichidan ko'rinish.",
    cityTitle1: "Kunu tun",
    cityTitle2: "yashaydigan shahar",
    cityLead: "Ko'chalarda transport va piyodalar. Kun tunga almashadi.",
    place1: "Bozor",
    place2: "Bog'",
    place3: "Temir yo'l vokzali",
    place4: "Stadion",
    garageTitle1: "O'z garajingizni",
    garageTitle2: "yig'ing",
    progressLead: "18 ta mashina — har birining o'lchami, kuchi va boshqaruvi boshqacha. Bo'yoq rangini o'zingiz tanlang.",
    paint: "Bo'yoq rangi",
    perk1: "Mashinalar",
    perk1d: "Har xil o'lcham, quvvat va boshqaruv.",
    perk2: "Daraja va reyting",
    perk2d: "Daraja va reyting oshgani sari daromad ko'payadi.",
    perk3: "Grafika darajasi",
    perk3d: "Past, o'rta va yuqori grafika sozlamalari.",
    perk4: "Reklamasiz",
    perk4d: "Hozirgi versiyada reklama va hisobga kirish yo'q.",
    ctaTitle: "Rul sizniki",
    ctaLead: "Drive a Car hozir Google Play'da. Internetsiz o'ynang.",
    footer: "Komil Usmonqulov (Anfka) · com.anfka.carsim",
    supportTitle: "Yordam",
    supportLead: "Savol, xato yoki taklif bo'lsa, yozing. Javob shu pochtaga keladi.",
    email: "Email orqali yozish",
    faq1: "O'yin internetsiz ishlaydimi?",
    faq1a: "Ha. Drive a Car oflayn ishlaydi.",
    faq2: "O'yin tili qaysi?",
    faq2a: "O'yin ichidagi til — o'zbekcha.",
    faq3: "Natijalarim qayerda saqlanadi?",
    faq3a: "Pul, daraja, reyting, mashinalar, davlat raqamlari, sozlamalar va o'yinchi ismi qurilmangizda saqlanadi. Ularni o'chirish uchun ilova ma'lumotlarini tozalang yoki o'yinni o'chirib tashlang.",
    faq4: "Reklama bormi?",
    faq4a: "Hozirgi versiyada reklama, hisobga kirish va analitika yo'q.",
    privacyTitle: "Maxfiylik siyosati",
    privacyLead: "Google Play'dagi Drive A Car o'yini uchun maxfiylik siyosati.",
    back: "Bosh sahifa"
  },
  en: {
    skip: "Skip to content",
    navModes: "Modes",
    navDrive: "Driving",
    navCity: "City",
    navGarage: "Garage",
    navSupport: "Support",
    navPrivacy: "Privacy",
    menu: "Menu",
    kicker: "Google Play · Android · Offline",
    lead: "Get behind the wheel in an open 3D city inspired by Uzbekistan. Start with a modest sedan, take on jobs, earn in-game money and build up your garage.",
    play: "Get it on Google Play",
    more: "Hit the road",
    scroll: "Scroll down",
    garageSign: "GARAGE",
    loadKicker: "First job",
    loadTitle: "Load the cargo",
    giant: "GAME MODES",
    kmh: "km/h",
    statCars: "cars",
    statModes: "game modes",
    statOffline: "Offline",
    statOfflineHint: "play without internet",
    statLang: "Uzbek",
    statLangHint: "in-game language",
    modesTitle1: "Every road",
    modesTitle2: "is a new chance.",
    modesLead: "Free drive, taxi, cargo and races, all in one city. Finish jobs, earn in-game money and grow your garage.",
    mode1: "Free drive",
    mode1d: "Explore the city at your own pace.",
    mode2: "Taxi",
    mode2d: "Pick up passengers and get them there on time.",
    mode3: "Cargo",
    mode3d: "Load goods and deliver them without damage.",
    mode4: "Races",
    mode4d: "Pass every checkpoint before time runs out.",
    driveTitle1: "Real driving",
    driveTitle2: "at every turn",
    driveLead: "Choose your gearbox, watch your fuel and follow the rules of the road.",
    drive1: "Gearbox",
    drive1d: "Pick automatic or manual transmission.",
    drive2: "Fuel and repairs",
    drive2d: "Fuel runs down, cars take damage and need repairs.",
    drive3: "Road rules",
    drive3d: "Traffic lights, speed cameras and fines.",
    drive4: "Camera views",
    drive4d: "Several cameras, including the cockpit view.",
    cityTitle1: "A city alive",
    cityTitle2: "day and night",
    cityLead: "Traffic and pedestrians fill the streets as day turns to night.",
    place1: "Bazaar",
    place2: "Park",
    place3: "Railway station",
    place4: "Stadium",
    garageTitle1: "Build your",
    garageTitle2: "own garage",
    progressLead: "18 cars, each with its own size, power and handling. Pick the paint colour yourself.",
    paint: "Paint colour",
    perk1: "Cars",
    perk1d: "Different size, power and handling.",
    perk2: "Level and rating",
    perk2d: "Higher level and rating bring higher earnings.",
    perk3: "Graphics levels",
    perk3d: "Low, medium and high graphics settings.",
    perk4: "No ads",
    perk4d: "The current version has no ads and no account sign-in.",
    ctaTitle: "The wheel is yours",
    ctaLead: "Drive a Car is on Google Play now. Play offline.",
    footer: "Komil Usmonqulov (Anfka) · com.anfka.carsim",
    supportTitle: "Support",
    supportLead: "Questions, bugs or ideas: write to the support email.",
    email: "Email support",
    faq1: "Does the game work offline?",
    faq1a: "Yes. Drive a Car works offline.",
    faq2: "What language is the game in?",
    faq2a: "The in-game language is Uzbek.",
    faq3: "Where is my progress saved?",
    faq3a: "Money, level, rating, cars, number plates, settings and your player name stay on your device. Clear the app data or uninstall the game to delete them.",
    faq4: "Does the game have ads?",
    faq4a: "The current version has no ads, no account sign-in and no analytics.",
    privacyTitle: "Privacy Policy",
    privacyLead: "Privacy policy for the Drive A Car game on Google Play.",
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
  document.dispatchEvent(new CustomEvent("langchange", { detail: lang }));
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
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }
  document.querySelectorAll("[data-play]").forEach((el) => {
    el.setAttribute("href", PLAY_URL);
  });
});
