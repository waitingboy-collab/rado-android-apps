/* ==========================================================================
   Android приложения — Радослав Чакъров
   Чист JavaScript, без build стъпка. Работи и директно от file://.
   ========================================================================== */

/* --------------------------------------------------------------------------
   ПРИЛОЖЕНИЯ
   За ново приложение добави обект в масива. Всяко текстово поле е { bg, en }.
   Задължителни: id, icon, repo, apk, name, description, features, requirements.
   По избор: links (допълнителни връзки), note (малка бележка под картата).
   -------------------------------------------------------------------------- */
const apps = [
  {
    id: "gaida-harmonia",
    icon: "icons/gaida-harmonia.svg",
    repo: "https://github.com/waitingboy-collab/gaida-harmonia-android",
    apk: "https://github.com/waitingboy-collab/gaida-harmonia-android/releases/latest",
    name: { bg: "Гайда Хармония", en: "Gaida Harmonia" },
    description: {
      bg: "Слуша каба гайда през микрофона и в реално време свири акорди, бас и тъпан — като клавирист до теб.",
      en: "Listens to a kaba gaida through the microphone and plays chords, bass and drum in real time — like a keyboard player next to you.",
    },
    features: {
      bg: [
        "Сама засича тоника, лад, темпо и размер: право хоро, ръченица, пайдушко, дайчово, копаница, бавна песен без тъпан",
        "Акордът се сменя ~60–80 ms след новия тон, а орнаментите не го местят",
        "Без интернет и без реклами — ползва само микрофона",
      ],
      en: [
        "Detects tonic, mode, tempo and meter on its own: pravo horo, rachenitsa, paydushko, daychovo, kopanitsa, slow song without drum",
        "The chord changes ~60–80 ms after a new note, and ornaments don't move it",
        "No internet and no ads — it only uses the microphone",
      ],
    },
    requirements: {
      bg: ["Android 8.0+", "Достъп до микрофона", "Препоръчват се слушалки"],
      en: ["Android 8.0+", "Microphone access", "Headphones recommended"],
    },
  },
  {
    id: "kaba-gaida",
    icon: "icons/kaba-gaida.svg",
    repo: "https://github.com/waitingboy-collab/kaba-gaida-android",
    apk: "https://github.com/waitingboy-collab/kaba-gaida-android/releases/latest",
    name: { bg: "Каба гайда — помощник за начинаещи", en: "Kaba Gaida — Beginner's Helper" },
    description: {
      bg: "Три инструмента за начинаещия гайдар: ручило, тунер и упражнение за равно духане.",
      en: "Three tools for the beginner gaida player: drone, tuner and a steady-blowing exercise.",
    },
    features: {
      bg: [
        "Ручило: избор каба/джура, калибриране за 4 s, неутрални интервали (¾ тон)",
        "Тунер: коя стъпка свириш спрямо тониката (I, Г2, н3, 5…) и с колко цента се отклоняваш",
        "Духане: графика на тона за последните 15 s и оценка 0–100 за равно налягане в меха",
      ],
      en: [
        "Drone (ruchilo): choose kaba or dzhura, 4-second calibration, neutral intervals (¾ tone)",
        "Tuner: which scale degree you're playing relative to the tonic (I, M2, n3, 5…) and how many cents you're off",
        "Blowing: pitch graph of the last 15 s and a 0–100 score for steady bag pressure",
      ],
    },
    requirements: {
      bg: ["Android 8.0+", "Достъп до микрофона"],
      en: ["Android 8.0+", "Microphone access"],
    },
    links: [
      {
        label: { bg: "Има и версия за Windows", en: "Also available for Windows" },
        url: "https://github.com/waitingboy-collab/kaba-gaida",
      },
    ],
  },
  {
    id: "tiktok-welcome-bot",
    icon: "icons/tiktok-welcome-bot.svg",
    repo: "https://github.com/waitingboy-collab/tiktok-welcome-bot",
    apk: "https://github.com/waitingboy-collab/tiktok-welcome-bot/releases/latest",
    name: { bg: "TikTok LIVE — Приветствия", en: "TikTok LIVE — Welcomes" },
    description: {
      bg: "Чете чата на TikTok LIVE и пише автоматично: поздрави за новодошлите, благодарности за подаръци и последвания.",
      en: "Reads the TikTok LIVE chat and replies automatically: greetings for newcomers, thanks for gifts and follows.",
    },
    features: {
      bg: [
        "Автоматични поздрави за новодошлите зрители",
        "Благодарности за подаръци и последвания",
        "Превод за чуждестранни зрители — получават поздрав на своя език",
        "Защита срещу спам: по един поздрав на зрител, пауза между коментарите, ограничени опашки",
      ],
      en: [
        "Automatic greetings for new viewers",
        "Thank-you messages for gifts and follows",
        "Translation for foreign viewers — they get greeted in their own language",
        "Spam protection: one greeting per viewer, a pause between comments, limited queues",
      ],
    },
    requirements: {
      bg: ["Android 8.0+"],
      en: ["Android 8.0+"],
    },
    note: {
      bg: "Неофициално приложение, не е свързано с TikTok. Използвай отговорно.",
      en: "Unofficial app, not affiliated with TikTok. Use responsibly.",
    },
  },
  {
    id: "podredi",
    icon: "icons/podredi.svg",
    repo: "https://github.com/waitingboy-collab/podredi-android",
    apk: "https://github.com/waitingboy-collab/podredi-android/releases/latest",
    name: { bg: "Подреди — приложения в папки", en: "Podredi — Apps in Folders" },
    description: {
      bg: "Подрежда разпилените приложения на телефона в папки по категории — автоматично, още при първото отваряне.",
      en: "Sorts the scattered apps on your phone into folders by category — automatically, the first time you open it.",
    },
    features: {
      bg: [
        "Автоматични папки: Комуникация, Социални, Снимки и видео, Финанси, Пазаруване, Храна, Инструменти и още",
        "Познава българските приложения — банки, eMAG, OLX, Glovo, БДЖ",
        "Задръж пръст върху приложение, за да го преместиш или да направиш своя папка",
        "Добавяш папка на началния екран като пряк път",
        "Без интернет, без реклами и без специални разрешения",
      ],
      en: [
        "Automatic folders: Communication, Social, Photo & Video, Finance, Shopping, Food, Tools and more",
        "Knows Bulgarian apps — banks, eMAG, OLX, Glovo, BDZ",
        "Long-press an app to move it or to create your own folder",
        "Add any folder to your home screen as a shortcut",
        "No internet, no ads and no special permissions",
      ],
    },
    requirements: {
      bg: ["Android 8.0+"],
      en: ["Android 8.0+"],
    },
    note: {
      bg: "На Xiaomi разреши „Преки пътища на началния екран“ в настройките на приложението, за да добавяш папки там.",
      en: "On Xiaomi, allow “Home screen shortcuts” in the app's settings to add folders there.",
    },
  },
];

/* --------------------------------------------------------------------------
   ПРЕВОДИ на интерфейса
   -------------------------------------------------------------------------- */
const i18n = {
  bg: {
    "meta.title": "Android приложения — Радослав Чакъров",
    "meta.description":
      "Безплатни Android приложения от Радослав Чакъров: акомпанимент и помощник за каба гайда, приветствия за TikTok LIVE и подреждане на приложенията в папки. Свали APK директно от GitHub.",
    "header.name": "Радослав Чакъров",
    "lang.label": "Език",
    "hero.eyebrow": "Kotlin + Jetpack Compose",
    "hero.title": "Android приложения",
    "hero.subtitle": "Радослав Чакъров — самоук разработчик от Крумовград.",
    "hero.lead": "Безплатни приложения за телефон. Сваляш APK файла директно от GitHub и го инсталираш за минута.",
    "hero.ctaApps": "Виж приложенията",
    "hero.ctaInstall": "Как да инсталирам",
    "apps.title": "Приложения",
    "apps.lead": "Всяко приложение има страница с версии в GitHub. Бутонът „Изтегли APK“ води към последната.",
    "card.features": "Функции",
    "card.requirements": "Изисквания",
    "card.download": "⬇ Изтегли APK",
    "card.code": "Код в GitHub",
    "card.downloadHint": "Отваря последната версия в GitHub — свали .apk файла от „Assets“.",
    "install.title": "Как да инсталирам APK",
    "install.lead": "Приложенията не са в Google Play, затова се инсталират ръчно. Отнема около минута.",
    "install.steps": [
      ["Свали файла", "Отвори линка „Изтегли APK“ от телефона и свали .apk файла от секцията „Assets“."],
      ["Разреши инсталирането", "Разреши „Инсталиране от неизвестни източници“ за браузъра. Обикновено Android сам те пита при първия опит."],
      ["Инсталирай", "Отвори изтегления файл и натисни „Инсталиране“."],
      ["Разреши достъпа", "При първо пускане разреши исканите разрешения — например микрофона."],
    ],
    "install.tip": "Ако Play Protect покаже предупреждение, отвори „Повече подробности“ и избери „Инсталиране въпреки това“.",
    "footer.portfolio": "Портфолио",
    "footer.github": "GitHub",
    "footer.copy": "Радослав Чакъров",
  },
  en: {
    "meta.title": "Android Apps — Radoslav Chakarov",
    "meta.description":
      "Free Android apps by Radoslav Chakarov: accompaniment and a beginner's helper for the kaba gaida, welcomes for TikTok LIVE and sorting your apps into folders. Download the APK straight from GitHub.",
    "header.name": "Radoslav Chakarov",
    "lang.label": "Language",
    "hero.eyebrow": "Kotlin + Jetpack Compose",
    "hero.title": "Android Apps",
    "hero.subtitle": "Radoslav Chakarov — a self-taught developer from Krumovgrad, Bulgaria.",
    "hero.lead": "Free apps for your phone. Download the APK straight from GitHub and install it in a minute.",
    "hero.ctaApps": "See the apps",
    "hero.ctaInstall": "How to install",
    "apps.title": "Apps",
    "apps.lead": "Each app has a releases page on GitHub. The “Download APK” button opens the latest one.",
    "card.features": "Features",
    "card.requirements": "Requirements",
    "card.download": "⬇ Download APK",
    "card.code": "Code on GitHub",
    "card.downloadHint": "Opens the latest release on GitHub — download the .apk file from “Assets”.",
    "install.title": "How to install the APK",
    "install.lead": "These apps are not on Google Play, so you install them manually. It takes about a minute.",
    "install.steps": [
      ["Download the file", "Open the “Download APK” link on your phone and download the .apk file from the “Assets” section."],
      ["Allow installing", "Allow “Install unknown apps” for your browser. Android usually asks you on the first try."],
      ["Install", "Open the downloaded file and tap “Install”."],
      ["Grant access", "On first launch, allow the permissions the app asks for — for example the microphone."],
    ],
    "install.tip": "If Play Protect shows a warning, tap “More details” and choose “Install anyway”.",
    "footer.portfolio": "Portfolio",
    "footer.github": "GitHub",
    "footer.copy": "Radoslav Chakarov",
  },
};

/* --------------------------------------------------------------------------
   ЕЗИК
   -------------------------------------------------------------------------- */
const LANG_KEY = "lang";
const LANGS = Object.keys(i18n);

function loadLang() {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (LANGS.includes(saved)) return saved;
  } catch (e) {
    /* localStorage може да е недостъпен (частен режим и др.) */
  }
  return "bg";
}

function saveLang(lang) {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch (e) {
    /* без запис — сайтът пак работи */
  }
}

let lang = loadLang();
const t = (key) => i18n[lang][key];

/* --------------------------------------------------------------------------
   ПОМОЩНИ ФУНКЦИИ за DOM
   -------------------------------------------------------------------------- */
function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") node.className = v;
    else if (k === "text") node.textContent = v;
    else node.setAttribute(k, v);
  }
  for (const child of [].concat(children)) {
    if (child == null) continue;
    node.append(child);
  }
  return node;
}

const checkIcon = () => {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 20 20");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("class", "mt-0.5 h-5 w-5 flex-none text-brand-600");
  const path = document.createElementNS(ns, "path");
  path.setAttribute("fill", "currentColor");
  path.setAttribute(
    "d",
    "M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0z"
  );
  svg.append(path);
  return svg;
};

/* --------------------------------------------------------------------------
   РЕНДЕРИРАНЕ
   -------------------------------------------------------------------------- */
function renderApps() {
  const list = document.getElementById("app-list");
  list.replaceChildren(
    ...apps.map((app) => {
      const features = el(
        "ul",
        { class: "mt-3 space-y-2.5" },
        app.features[lang].map((f) =>
          el("li", { class: "flex gap-2.5 text-[15px] leading-relaxed text-stone-700" }, [checkIcon(), el("span", { text: f })])
        )
      );

      const requirements = el(
        "ul",
        { class: "mt-3 flex flex-wrap gap-2" },
        app.requirements[lang].map((r) =>
          el("li", {
            class: "rounded-full bg-stone-100 px-3 py-1 text-sm font-medium text-stone-700 ring-1 ring-inset ring-stone-200",
            text: r,
          })
        )
      );

      const extraLinks = (app.links || []).map((l) =>
        el("a", {
          href: l.url,
          target: "_blank",
          rel: "noopener",
          class: "inline-flex items-center gap-1 text-sm font-semibold text-brand-700 underline decoration-brand-300 underline-offset-4 hover:decoration-brand-600",
          text: `${l.label[lang]} →`,
        })
      );

      const note = app.note
        ? el("p", {
            class: "mt-5 rounded-xl bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-900 ring-1 ring-inset ring-amber-200",
            text: `ℹ ${app.note[lang]}`,
          })
        : null;

      return el("li", { id: app.id, class: "scroll-mt-20" }, [
        el("article", { class: "rounded-3xl bg-white p-5 shadow-sm ring-1 ring-stone-200/80 sm:p-8" }, [
          el("div", { class: "flex items-center gap-4" }, [
            el("img", {
              src: app.icon,
              alt: "",
              width: "64",
              height: "64",
              class: "h-14 w-14 flex-none rounded-2xl shadow-sm sm:h-16 sm:w-16",
            }),
            el("h3", { class: "min-w-0 text-xl font-bold leading-tight tracking-tight text-stone-900 sm:text-2xl", text: app.name[lang] }),
          ]),
          el("p", { class: "mt-4 leading-relaxed text-stone-600 sm:mt-2 sm:pl-20", text: app.description[lang] }),
          el("div", { class: "mt-6 grid gap-6 md:grid-cols-[1fr_auto] md:gap-10" }, [
            el("div", {}, [
              el("h4", { class: "text-xs font-bold uppercase tracking-wider text-stone-500", text: t("card.features") }),
              features,
            ]),
            el("div", { class: "md:w-56" }, [
              el("h4", { class: "text-xs font-bold uppercase tracking-wider text-stone-500", text: t("card.requirements") }),
              requirements,
              extraLinks.length ? el("div", { class: "mt-4 flex flex-col gap-2" }, extraLinks) : null,
            ]),
          ]),
          note,
          el("div", { class: "mt-6 flex flex-col gap-3 sm:flex-row sm:items-center" }, [
            el("a", {
              href: app.apk,
              target: "_blank",
              rel: "noopener",
              class:
                "inline-flex min-h-[48px] items-center justify-center rounded-xl bg-brand-600 px-6 font-semibold text-white shadow-sm transition hover:bg-brand-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600",
              text: t("card.download"),
            }),
            el("a", {
              href: app.repo,
              target: "_blank",
              rel: "noopener",
              class:
                "inline-flex min-h-[48px] items-center justify-center rounded-xl bg-white px-6 font-semibold text-stone-800 ring-1 ring-inset ring-stone-300 transition hover:bg-stone-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-500",
              text: t("card.code"),
            }),
          ]),
          el("p", { class: "mt-3 text-sm text-stone-500", text: t("card.downloadHint") }),
        ]),
      ]);
    })
  );
}

function renderInstallSteps() {
  const list = document.getElementById("install-steps");
  list.replaceChildren(
    ...t("install.steps").map(([title, body], i) =>
      el("li", { class: "flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-stone-200/80" }, [
        el("span", {
          class: "flex h-9 w-9 flex-none items-center justify-center rounded-full bg-brand-600 font-bold text-white",
          "aria-hidden": "true",
          text: String(i + 1),
        }),
        el("div", {}, [
          el("p", { class: "font-semibold text-stone-900", text: title }),
          el("p", { class: "mt-1 leading-relaxed text-stone-600", text: body }),
        ]),
      ])
    )
  );
}

function applyStaticTexts() {
  document.documentElement.lang = lang;
  document.title = t("meta.title");
  document.querySelector('meta[name="description"]').setAttribute("content", t("meta.description"));

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const value = t(node.dataset.i18n);
    if (typeof value === "string") node.textContent = value;
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((node) => {
    node.setAttribute("aria-label", t(node.dataset.i18nAria));
  });

  document.querySelectorAll("[data-lang]").forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.setAttribute("aria-pressed", String(active));
    btn.classList.toggle("bg-white", active);
    btn.classList.toggle("text-stone-900", active);
    btn.classList.toggle("shadow-sm", active);
    btn.classList.toggle("text-stone-500", !active);
  });
}

function render() {
  applyStaticTexts();
  renderApps();
  renderInstallSteps();
}

function setLang(next) {
  if (!LANGS.includes(next) || next === lang) return;
  lang = next;
  saveLang(lang);
  render();
}

/* --------------------------------------------------------------------------
   СТАРТ
   -------------------------------------------------------------------------- */
document.querySelectorAll("[data-lang]").forEach((btn) => {
  btn.addEventListener("click", () => setLang(btn.dataset.lang));
});
document.getElementById("year").textContent = String(new Date().getFullYear());
render();
