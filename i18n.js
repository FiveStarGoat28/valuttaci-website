(function () {
  const LANG_TO_CC = {
    nl: "nl", en: "gb", es: "es", de: "de", fr: "fr", pt: "pt", it: "it",
    ar: "sa", tr: "tr", ru: "ru", ja: "jp", ko: "kr", "zh-CN": "cn", "zh-TW": "tw",
    hi: "in", sr: "sr", pl: "pl", id: "id", vi: "vi", th: "th", sv: "se",
    da: "dk", fi: "fi", no: "no", el: "gr", cs: "cz", sk: "sk", hu: "hu",
    ro: "ro", bg: "bg", hr: "hr", sl: "si", et: "ee", lv: "lv", lt: "lt",
    uk: "ua", he: "il", fa: "ir", ur: "pk", bn: "bd", ta: "in", te: "in",
    mr: "in", gu: "in", kn: "in", ml: "in", pa: "in", ne: "np", si: "lk",
    my: "mm", km: "kh", lo: "la", ms: "my", tl: "ph", sw: "ke", af: "za",
    am: "et", yo: "ng", ig: "ng", ha: "ng", zu: "za", xh: "za", so: "so",
    ka: "ge", hy: "am", az: "az", kk: "kz", uz: "uz", mn: "mn", sq: "al",
    bs: "ba", mk: "mk", is: "is", ga: "ie", cy: "gb", mt: "mt",
    ca: "es", eu: "es", gl: "es"
  };

  // Google Translate verwacht voor Hebreeuws de code "iw" in plaats van "he"
  const GT_CODE_MAP = {
    he: "iw"
  };
  const RTL_LANGS = new Set(["he", "iw", "ar", "fa", "ur"]);

  function toGtCode(code) {
    return GT_CODE_MAP[code] || code;
  }

  function flagUrl(code) {
    const cc = LANG_TO_CC[code] || code;
    return `https://flagcdn.com/w40/${cc}.png`;
  }

  function applyDirection(code) {
    document.documentElement.dir = RTL_LANGS.has(code) ? "rtl" : "ltr";
  }

  const GT_LANGUAGES = [
    { code: "nl", label: "Nederlands" },
    { code: "en", label: "English" },
    { code: "es", label: "Español" },
    { code: "de", label: "Deutsch" },
    { code: "fr", label: "Français" },
    { code: "pt", label: "Português" },
    { code: "it", label: "Italiano" },
    { code: "ar", label: "العربية" },
    { code: "tr", label: "Türkçe" },
    { code: "ru", label: "Русский" },
    { code: "uk", label: "Українська" },
    { code: "pl", label: "Polski" },
    { code: "ja", label: "日本語" },
    { code: "ko", label: "한국어" },
    { code: "zh-CN", label: "简体中文" },
    { code: "zh-TW", label: "繁體中文" },
    { code: "hi", label: "हिन्दी" },
    { code: "ur", label: "اردو" },
    { code: "bn", label: "বাংলা" },
    { code: "pa", label: "ਪੰਜਾਬੀ" },
    { code: "ta", label: "தமிழ்" },
    { code: "te", label: "తెలుగు" },
    { code: "mr", label: "मराठी" },
    { code: "gu", label: "ગુજરાતી" },
    { code: "kn", label: "ಕನ್ನಡ" },
    { code: "ml", label: "മലയാളം" },
    { code: "ne", label: "नेपाली" },
    { code: "si", label: "සිංහල" },
    { code: "id", label: "Bahasa Indonesia" },
    { code: "ms", label: "Bahasa Melayu" },
    { code: "tl", label: "Filipino / Tagalog" },
    { code: "vi", label: "Tiếng Việt" },
    { code: "th", label: "ไทย" },
    { code: "my", label: "မြန်မာ (Burmese)" },
    { code: "km", label: "ខ្មែរ (Khmer)" },
    { code: "lo", label: "ລາວ (Lao)" },
    { code: "sv", label: "Svenska" },
    { code: "da", label: "Dansk" },
    { code: "no", label: "Norsk" },
    { code: "fi", label: "Suomi" },
    { code: "is", label: "Íslenska" },
    { code: "el", label: "Ελληνικά" },
    { code: "cs", label: "Čeština" },
    { code: "sk", label: "Slovenčina" },
    { code: "hu", label: "Magyar" },
    { code: "ro", label: "Română" },
    { code: "bg", label: "Български" },
    { code: "hr", label: "Hrvatski" },
    { code: "bs", label: "Bosanski" },
    { code: "sl", label: "Slovenščina" },
    { code: "mk", label: "Македонски" },
    { code: "sq", label: "Shqip" },
    { code: "et", label: "Eesti" },
    { code: "lv", label: "Latviešu" },
    { code: "lt", label: "Lietuvių" },
    { code: "he", label: "עברית" },
    { code: "fa", label: "فارسی" },
    { code: "ka", label: "ქართული" },
    { code: "hy", label: "Հայերեն" },
    { code: "az", label: "Azərbaycan" },
    { code: "kk", label: "Қазақ тілі" },
    { code: "uz", label: "Oʻzbek" },
    { code: "mn", label: "Монгол" },
    { code: "sw", label: "Kiswahili" },
    { code: "af", label: "Afrikaans" },
    { code: "am", label: "አማርኛ" },
    { code: "yo", label: "Yorùbá" },
    { code: "ig", label: "Igbo" },
    { code: "ha", label: "Hausa" },
    { code: "zu", label: "isiZulu" },
    { code: "xh", label: "isiXhosa" },
    { code: "so", label: "Soomaali" },
    { code: "ga", label: "Gaeilge" },
    { code: "cy", label: "Cymraeg" },
    { code: "mt", label: "Malti" },
    { code: "ca", label: "Català" },
    { code: "eu", label: "Euskara" },
    { code: "gl", label: "Galego" }
  ];

  // Engelse kernvertalingen voor directe UI-schakeling
  const EN_DICT = {
    nav_home: "Home",
    nav_features: "Features",
    nav_roadmap: "Roadmap",
    nav_pricing: "Pricing",
    nav_compliance: "Compliance / Students",
    nav_agenda: "Agenda",
    nav_merch: "Merch",
    nav_stages: "Internships",
    nav_contact: "Contact",
    nav_pages: "Pages",
    nav_legal: "Legal",
    cta_open_app: "Open Web App",
    cta_packages: "Packages",
    cta_whitelabel: "White-label solutions",
    feat_title: "Features",
    feat_sub: "Overview of key capabilities in Interax Manta and Valuttaci software tools.",
    feat_1_title: "Network Detection & Scans",
    feat_1_desc: "Automatic chain recognition across 29 blockchains: Sui, Solana, Tron, 16 EVM networks, basic scans for 10 additional chains, and Bitcoin (BTC) from January 1, 2027.",
    feat_2_title: "SHA-256 Sealing",
    feat_2_desc: "Fixed hash checks and QR verification for real PDF dossiers; notes and sanctions findings stay separate from sealed facts.",
    feat_3_title: "Local Processing",
    feat_3_desc: "No central dossier storage or mandatory KYC; analysis output stays on your device, with 600+ watch-only wallets without a seed phrase.",
    feat_4_title: "Dossiers & Fund Flows",
    feat_4_desc: "Cross-chain hops (10, 25, or 50 steps), clickable explorers (Etherscan, BscScan, Solana, Sui), and reporting guide across 9 jurisdictions (IRS 1099-DA, MiCA, Wwft).",
    feat_5_title: "OFAC SDN Screening",
    feat_5_desc: "Daily sync with source name and publication/fetch date. No match does not mean an address is safe or innocent.",
    feat_6_title: "Bundle Cases & Temporary Links",
    feat_6_desc: "Bundle real dossiers into one PDF with a verification link, share a single hop, and manage temporary case links (7, 30, or 90 days, revocable anytime).",
    feat_7_title: "Pair Phone & Browser",
    feat_7_desc: "Pair mobile and web app with a one-time 6-character code (valid for 10 minutes) to keep dossiers, watchlist, and tokens in sync.",
    feat_8_title: "Academy & 25 Languages",
    feat_8_desc: "2 free practice cases (Ronin Bridge 2022 and anonymized BNB Smart Chain wallet drain), question-mark glossary, and AI summaries in 25 languages (20 auto-translated).",
    feat_cp_title: "V·A·L·U·T·T·A·C·I — The 9 Core Principles",
    feat_cp_desc: "Nine principles behind Valuttaci and how the INTERAX engine turns multi-chain activity (including Bitcoin) into verifiable reports.",
    cp_v: "Direct insights without barriers.",
    cp_a: "Multi-chain and locally structured.",
    cp_l: "Clear chain and hop overview.",
    cp_u: "Practical for victims and teams.",
    cp_t1: "Verifiable, no hidden subscriptions.",
    cp_t2: "Clear scope and sources.",
    cp_a2: "Careful alignment with chain data.",
    cp_c: "Built for reporting and policy.",
    cp_i: "Evolves alongside networks."
  };

  // Sranantongo-woordenboek (officiële spelling van 1986)
  const SR_RAG_DICT = {
    nav_home: "Oso",
    nav_features: "Funksjon",
    nav_roadmap: "Pasi-plan",
    nav_pricing: "Prijs",
    nav_compliance: "Compliance / Studenten",
    nav_agenda: "Agenda",
    nav_merch: "Merch",
    nav_stages: "Stage",
    nav_contact: "Kontakti",
    nav_pages: "Blad",
    nav_legal: "Wet-tor",
    cta_open_app: "Opo Web App",
    cta_packages: "Pakket",
    cta_whitelabel: "White-label solutions",
    hero_title: "Moro bun digitali wrokosani gi wan krin grontapu.",
    hero_sub: "Valuttaci e meki software, multi-chain blockchain-ondrosuku èn app nanga wan fasti prijs sondro account-plicht.",
    check_label: "INTERAX MANTA · ESI WALLET- ÈN NETWERK-LUKU",
    check_btn: "Bigin ondrosuku",
    check_status: "Si wantronso sortu netwerk a de èn opo a scan na ini Interax Manta.",
    c1_title: "Real-time Ondrosuku",
    c1_desc: "Luku netwerk èn keti na tapu EVM, Sui, Solana nanga Tron sondro fu meki wan account.",
    c2_title: "Krin Data",
    c2_desc: "A e wroko nanga openbari blockchain-data sondro kibri kostu noso abonnement.",
    odo_transparantie: "“Sani di krin no abi fu kibri.”",
    odo_transparantie_nl: "Wat zuiver of eerlijk is, hoeft zich niet te verstoppen.",
    c3_title: "Esi Kontrole",
    c3_desc: "SHA-256 tapu PDF-rapport nanga QR-kontrole fu abi wan krin verslag.",
    p1_title: "Forensisch Incident Dossier",
    p1_desc: "Korti verslag fu hops, risico-cijfer èn QR-kontrole.",
    p1_btn: "Opo voorbèldi-PDF",
    p2_title: "Moni-pasi",
    p2_desc: "Luku fa moni e go in èn go doro.",
    p2_btn: "Luku funksjon",
    p3_title: "Meld-wiser & Bitcoin",
    p3_desc: "Stapu fu hori buwisi èn Bitcoin-steun bigin 1 jan 2027.",
    p3_btn: "Luku pasi-plan",
    about_title: "Fu Valuttaci",
    about_p1: "Valuttaci (handelsnamen: Valuttaci · Interax Manta, KvK 42268838, SBI 62100) de na Apeldoorn èn e meki computerprogramma, web- nanga mobile app èn ondrosuku-wrokosani. Wi e wroko privacy-first: yu no abi fu meki wan account noso poti dossier na mindri, nanga fasti prijs sondro kibri abonnement.",
    about_p2: "Nanga Interax Manta wi e yepi sma fu luku openbari blockchain-data na tapu difrenti netwerk èn tapu en nanga SHA-256.",
    feat_title: "Funksjon",
    feat_sub: "Luku den moro prenspari funksjon fu Interax Manta nanga den software-wrokosani fu Valuttaci.",
    feat_1_title: "Netwerk-fudaki & Scan",
    feat_1_desc: "Si wantronso sortu netwerk a de èn luku keti na tapu 29 netwerk (Sui, Solana, Tron, EVM) èn Bitcoin bigin 1 jan 2027.",
    feat_2_title: "SHA-256 Tapu-kontrole",
    feat_2_desc: "Fasti hash-kontrole nanga QR-kontrole gi trutru PDF-dossier; noti e tan aparti fu a tapu.",
    feat_3_title: "Wroko na tapu eigi aparaat",
    feat_3_desc: "No abi fu poti dossier na mindri noso KYC; 600+ wallet fu luku sondro seed phrase.",
    feat_4_title: "Dossier & Moni-pasi",
    feat_4_desc: "Keti (10, 25 noso 50 stapu), klik-explorer èn meld-wiser gi 9 presi.",
    feat_5_title: "OFAC SDN-Kontrole",
    feat_5_desc: "E kenki ibri dei nanga nen nanga datum. Geentref no wani taki a de veilig.",
    feat_6_title: "Bundel Tori & Tijdelik Link",
    feat_6_desc: "Bundel dossier na wan PDF nanga link, prati wan stapu èn tiri link fu 7, 30 noso 90 dei.",
    feat_7_title: "Fasi Telefon nanga Browser",
    feat_7_desc: "Fasi nanga wan 6-teken kode (10 miniti) fu hori dossier nanga token a srefi.",
    feat_8_title: "Academy & 25 Tongo",
    feat_8_desc: "2 fri oefencase (Ronin 2022 & BNB drain), boskopu nanga aksi-marki èn AI na ini 25 tongo.",
    feat_cp_title: "V·A·L·U·T·T·A·C·I — Den 9 prenspari sani",
    feat_cp_desc: "Den 9 sani di e tiri Valuttaci èn fa INTERAX e drai blockchain-data (wroko nanga Bitcoin) go na verslag.",
    cp_v: "Wantronso si sani sondro tapu.",
    cp_a: "Difrenti netwerk èn na tapu eigi aparaat.",
    cp_l: "Krin pasi fu keti nanga stapu.",
    cp_u: "Bun gi sma di kisi mankeri èn grupu.",
    cp_t1: "Kan kontroleer, no kibri abonnement.",
    cp_t2: "Krin sortu sani èn pe a e komoto.",
    cp_a2: "Fasi bun nanga blockchain-data.",
    cp_c: "Seti gi verslag nanga wet-regi.",
    cp_i: "E gro makandra nanga den netwerk.",
    feat_cta_title: "Yu wani pruberi en wantronso?",
    feat_cta_desc: "Opo a scanner na ini yu browser noso luku den nyun sani na tapu a pasi-plan.",
    feat_cta_roadmap: "Luku pasi-plan",
    feat_cta_app: "Opo Web App",
    road_title: "Pasi-plan",
    road_sub: "Nyun sani di o kon gi Interax Manta nanga den tra software-wrokosani fu Valuttaci.",
    road_1_tag: "Q4 2026 · KLAARI",
    road_1_title: "Multi-Chain Basis & SHA-256 Exports",
    road_1_desc: "Kopu na Google Play, feni netwerk, fasi dossier nanga voorbèldi-PDF.",
    road_2_tag: "1 JAN 2027 · SETI",
    road_2_title: "Bitcoin (UTXO) Steun",
    road_2_desc: "Sreka fu luku Bitcoin sei EVM-, Sui-, Solana- nanga Tron-steun di de kaba.",
    road_3_tag: "2027+ · GROEI",
    road_3_title: "Moro Software & Workflow-Wrokosani",
    road_3_desc: "Moro wrokosani, verslag-blad nanga tiri-steun na ondro SBI 62100.",
    road_cta_title: "Yu abi aksi fu a pasi-plan noso wani wan eigi sani?",
    road_cta_desc: "Luku den fasti-prijs pakket fu Valuttaci Studio noso seni wan boskopu wantronso.",
    price_tag: "VALUTTACI STUDIO · FASTI PRIJS",
    price_title: "Prijs & Pakket",
    price_sub: "Krin fasti-prijs pasi gi website, webapp, telefon-software nanga white-label solutions sondro kibri abonnement.",
    price_bronze_title: "Brons",
    price_bronze_desc: "Korti website noso basi-blad di krin èn e kon esi.",
    price_silver_title: "Silver",
    price_silver_desc: "Website na ini difrenti tongo nanga kontakti-pasi èn basi-fasi.",
    price_gold_tag: "TIER 03 · POPULÈR",
    price_gold_title: "Goud",
    price_gold_desc: "Moro bigi web-wrokosani noso portal nanga eigi sani èn export.",
    price_platinum_title: "Platina",
    price_platinum_desc: "Telefon- èn web-opseti nanga fasi, verslag èn privacy-first.",
    price_diamond_tag: "TIER 05 · ENTERPRISE",
    price_diamond_title: "Diamant",
    price_diamond_desc: "White-label solutions, multi-chain wrokosani noso bigi eigi platform.",
    price_btn_request: "Aksi pakket",
    price_btn_contact: "Taki fu disi",
    price_cta_title: "Wani wan prijs-papira noso white-label na yu eigi fasi?",
    price_cta_desc: "Seni wan boskopu go na info@valuttaci.com nanga san yu wani èn o ten.",
    price_cta_features: "Luku funksjon",
    contact_tag: "VALUTTACI · KONTAKTI",
    contact_title: "Seni wan boskopu",
    contact_sub: "Gi wroko-aksi, den pakket fu Valuttaci Studio, white-label solutions noso yepi gi Interax Manta.",
    contact_biz_title: "Wroko & Valuttaci Studio",
    contact_biz_desc: "Prijs-papira, eigi wroko, wrokosmakisani nanga white-label pasi.",
    contact_email_label: "E-mail:",
    contact_biz_btn: "Seni e-mail gi wroko",
    contact_sup_title: "Yepi gi Interax Manta",
    contact_sup_desc: "Aksi fu a telefon-app, webscanner noso dossier-papira.",
    contact_sup_btn: "Seni e-mail gi yepi",
    contact_reg_title: "Pe a de & Registraasje",
    contact_reg_names: "Valuttaci (Handelsnamen: Valuttaci · Interax Manta)",
    cta_title: "Yu de klari fu bigin nanga Valuttaci?",
    cta_desc: "Luku den fasti-prijs pakket fu Valuttaci Studio, white-label solutions noso seni wan boskopu wantronso.",
    cta_prices: "Prijs (€550–€9.500+)",
    cta_contact: "Seni kontakti",
    footer_kvk: "KvK: 42268838 · SBI 62100 — Ontwerpen van computerprogramma’s, web- en mobiele applicaties & analyse-tools",
    footer_risk: "AFM / MiCAR Warskow: Valuttaci nanga Interax Manta e gi soso informatie nanga ondrosuku-software na tapu openbari blockchain-data — no wan moni-advies, beleggingsadvies noso vergunning-plichtigi cryptodienst.",
    yt_strip_sub: "Wat krin de, no abi fu kibri.",
    yt_strip_cta: "Luku kanaal & 11s intro-video",
    sr_banner: "Yu e leisi a website disi na ini Sranantongo (spelling 1986)."
  };

  const NL_BACKUP = new Map();
  let activeGtCode = localStorage.getItem("valuttaci_gt_lang") || "";

  function snapshotNl() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      if (!NL_BACKUP.has(el)) NL_BACKUP.set(el, el.innerHTML);
    });
  }

  function hasActiveGoogTransCookie() {
    return document.cookie.split(";").some((part) => {
      const trimmed = part.trim();
      return trimmed.startsWith("googtrans=") && trimmed.length > "googtrans=".length;
    });
  }

  function setGoogTransCookie(targetLang) {
    const gtLang = toGtCode(targetLang);
    const val = gtLang && gtLang !== "nl" ? `/nl/${gtLang}` : "";
    const domain = location.hostname;
    if (!val) {
      document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      if (domain) document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${domain};`;
    } else {
      document.cookie = `googtrans=${val}; path=/;`;
      if (domain) document.cookie = `googtrans=${val}; path=/; domain=${domain};`;
    }
  }

  function applyDict(dict) {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (!dict) {
        if (NL_BACKUP.has(el)) el.innerHTML = NL_BACKUP.get(el);
        return;
      }
      if (dict === SR_RAG_DICT && key === "odo_transparantie") {
        el.innerHTML = `“Sani di krin no abi fu kibri.”<span class="odo-translation">${SR_RAG_DICT.odo_transparantie_nl}</span>`;
      } else if (dict[key]) {
        el.textContent = dict[key];
      }
    });
  }

  function applySrRag(active) {
    applyDict(active ? SR_RAG_DICT : null);

    document.querySelectorAll(".odo-line").forEach((el) => {
      el.style.display = active ? "block" : "none";
    });

    const banner = document.getElementById("sr-reader-banner");
    if (banner) {
      banner.textContent = SR_RAG_DICT.sr_banner;
      banner.classList.toggle("show", active);
    }

    const badge = document.getElementById("wallet-badge");
    const input = document.getElementById("wallet-input");
    if (badge && (!input || !input.value.trim())) {
      badge.textContent = active ? "E WAKTI ADRES" : "WACHT OP ADRES";
    }
  }

  function applyGoogleTranslate(code) {
    const hadCookie = hasActiveGoogTransCookie();
    if (!code || code === "nl") {
      setGoogTransCookie("nl");
      localStorage.removeItem("valuttaci_gt_lang");
      activeGtCode = "";
      applyDirection("nl");
      if (hadCookie) location.reload();
      return;
    }
    const gtCode = toGtCode(code);
    activeGtCode = code;
    localStorage.setItem("valuttaci_gt_lang", code);
    applyDirection(code);
    setGoogTransCookie(code);
    const combo = document.querySelector(".goog-te-combo");
    if (combo) {
      combo.value = gtCode;
      combo.dispatchEvent(new Event("change", { bubbles: true }));
    } else {
      location.reload();
    }
  }

  function syncSwitcherUi(lang, gtCode) {
    const triggerFlag = document.getElementById("gt-trigger-flag");
    const triggerLabel = document.getElementById("gt-trigger-label");
    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.classList.toggle("active", !gtCode && b.dataset.lang === lang);
    });
    if (triggerFlag && triggerLabel) {
      if (gtCode) {
        triggerFlag.src = flagUrl(gtCode);
        triggerLabel.textContent = gtCode.toUpperCase();
      } else if (lang === "sr") {
        triggerFlag.src = flagUrl("sr");
        triggerLabel.textContent = "SR";
      } else if (lang === "en") {
        triggerFlag.src = flagUrl("en");
        triggerLabel.textContent = "EN";
      } else {
        triggerFlag.src = flagUrl("nl");
        triggerLabel.textContent = "Talen";
      }
    }
  }

  window.setLanguage = function setLanguage(lang) {
    localStorage.setItem("valuttaci_lang", lang);
    document.documentElement.lang = lang;
    applyDirection(lang);
    if (lang === "sr") {
      const hadCookie = hasActiveGoogTransCookie();
      setGoogTransCookie("nl");
      localStorage.removeItem("valuttaci_gt_lang");
      activeGtCode = "";
      applySrRag(true);
      syncSwitcherUi("sr", "");
      if (hadCookie) location.reload();
    } else if (lang === "en") {
      applySrRag(false);
      applyDict(EN_DICT);
      syncSwitcherUi("en", "en");
      applyGoogleTranslate("en");
    } else {
      applySrRag(false);
      syncSwitcherUi("nl", "");
      applyGoogleTranslate("nl");
    }
  };

  function renderGtOptions(filterText = "") {
    const list = document.getElementById("gt-list");
    if (!list) return;
    const q = filterText.trim().toLowerCase();
    list.innerHTML = GT_LANGUAGES
      .filter((i) => i.label.toLowerCase().includes(q) || i.code.toLowerCase().includes(q))
      .map((i) => `<button type="button" class="gt-option ${activeGtCode === i.code ? "active" : ""}" data-code="${i.code}"><span class="gt-option-left"><img class="gt-flag" src="${flagUrl(i.code)}" alt="" referrerpolicy="no-referrer"><span>${i.label}</span></span><span class="gt-code">${i.code}</span></button>`)
      .join("");

    list.querySelectorAll(".gt-option").forEach((b) => {
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        const code = b.dataset.code;
        const menu = document.getElementById("gt-menu");
        const trigger = document.getElementById("gt-trigger");
        applySrRag(false);
        localStorage.setItem("valuttaci_lang", "nl");
        syncSwitcherUi("nl", code === "nl" ? "" : code);
        if (menu) menu.classList.remove("open");
        if (trigger) trigger.setAttribute("aria-expanded", "false");
        applyGoogleTranslate(code);
      });
    });
  }

  window.googleTranslateElementInit = function googleTranslateElementInit() {
    if (window.google && window.google.translate) {
      new window.google.translate.TranslateElement(
        { pageLanguage: "nl", autoDisplay: false },
        "google_translate_element"
      );
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    snapshotNl();
    const savedLang = localStorage.getItem("valuttaci_lang") || "nl";
    const savedGt = localStorage.getItem("valuttaci_gt_lang") || "";

    renderGtOptions();
    if (!savedGt && savedLang === "sr") {
      document.documentElement.lang = "sr";
      applyDirection("sr");
      applySrRag(true);
      syncSwitcherUi("sr", "");
    } else {
      applyDirection(savedGt || savedLang);
      applySrRag(false);
      if (savedLang === "en" && (!savedGt || savedGt === "en")) {
        applyDict(EN_DICT);
      }
      syncSwitcherUi(savedLang, savedGt);
    }

    const trigger = document.getElementById("gt-trigger");
    const menu = document.getElementById("gt-menu");
    const search = document.getElementById("gt-search");
    if (trigger && menu) {
      trigger.addEventListener("click", (e) => {
        e.stopPropagation();
        const open = menu.classList.toggle("open");
        trigger.setAttribute("aria-expanded", String(open));
        renderGtOptions(search ? search.value : "");
        if (open && search) setTimeout(() => search.focus(), 10);
      });
      menu.addEventListener("click", (e) => e.stopPropagation());
    }
    if (search) {
      search.addEventListener("input", () => renderGtOptions(search.value));
    }
    document.addEventListener("click", () => {
      if (menu) menu.classList.remove("open");
      if (trigger) trigger.setAttribute("aria-expanded", "false");
    });
  });
})();
