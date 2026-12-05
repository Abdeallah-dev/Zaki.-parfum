const WHATSAPP_NUMBER = "212781819066";
const INSTAGRAM_URL = "https://www.instagram.com/zaki_parfum_2002?cnvx=eW03eGNyYmIwb3lx";
const FAVORITES_KEY = "perfume-showcase-favorites";

const perfumes = [
  {
    id: "101",
    category: "men",
    brand: "acquaDiParma",
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=900&q=82",
    imageAlt: { ar: "زجاجة عطر على خلفية دافئة", fr: "Flacon de parfum sur un fond chaleureux" },
    name: { ar: "Acqua di Parma", fr: "Acqua di Parma" },
    description: { ar: "وارد ضمن إلهامات الكتالوغ الرجالي؛ الصورة توضيحية.", fr: "Référence de la rubrique Inspirations du catalogue homme ; visuel illustratif." },
    notes: { ar: "غير مذكورة في الكتالوغ", fr: "Non précisées dans le catalogue" },
    size: { ar: "غير مذكور في الكتالوغ", fr: "Non précisée dans le catalogue" }
  },
  {
    id: "102",
    category: "men",
    brand: "alHaramain",
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=82",
    imageAlt: { ar: "زجاجة عطر أنيقة", fr: "Élégant flacon de parfum" },
    name: { ar: "Sultan", fr: "Sultan" },
    description: { ar: "وارد ضمن إلهامات الكتالوغ الرجالي؛ الصورة توضيحية.", fr: "Référence de la rubrique Inspirations du catalogue homme ; visuel illustratif." },
    notes: { ar: "غير مذكورة في الكتالوغ", fr: "Non précisées dans le catalogue" },
    size: { ar: "غير مذكور في الكتالوغ", fr: "Non précisée dans le catalogue" }
  },
  {
    id: "103",
    category: "men",
    brand: "alRehab",
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=900&q=82&crop=entropy",
    imageAlt: { ar: "زجاجة عطر على خلفية دافئة", fr: "Flacon de parfum sur un fond chaleureux" },
    name: { ar: "Soft", fr: "Soft" },
    description: { ar: "وارد ضمن إلهامات الكتالوغ الرجالي؛ الصورة توضيحية.", fr: "Référence de la rubrique Inspirations du catalogue homme ; visuel illustratif." },
    notes: { ar: "غير مذكورة في الكتالوغ", fr: "Non précisées dans le catalogue" },
    size: { ar: "غير مذكور في الكتالوغ", fr: "Non précisée dans le catalogue" }
  },
  {
    id: "104",
    category: "men",
    brand: "amouage",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=82",
    imageAlt: { ar: "زجاجة عطر بإضاءة ناعمة", fr: "Flacon de parfum à la lumière douce" },
    name: { ar: "Interlude Man", fr: "Interlude Man" },
    description: { ar: "وارد ضمن إلهامات الكتالوغ الرجالي؛ الصورة توضيحية.", fr: "Référence de la rubrique Inspirations du catalogue homme ; visuel illustratif." },
    notes: { ar: "غير مذكورة في الكتالوغ", fr: "Non précisées dans le catalogue" },
    size: { ar: "غير مذكور في الكتالوغ", fr: "Non précisée dans le catalogue" }
  }
];

const translations = {
  ar: {
    announcement: "تفاصيل عطرك تبدأ من هنا — يسعدنا تواصلك",
    brand: "ZAKI PARFUM", brandTag: "اختيارك للعطر", navHome: "الرئيسية", navPerfumes: "العطور",
    navBrands: "الماركات", navAbout: "من نحن", navContact: "اتصل بنا", whatsapp: "تواصل معنا",
    menuOpen: "فتح القائمة", menuClose: "إغلاق القائمة",
    searchAction: "ابحث", quickBrandsLabel: "إلهامات من الكتالوغ",
    homeTitle: "اكتشف عطرك", allPerfumes: "عرض جميع العطور", orderNow: "اطلب الآن عبر WhatsApp",
    productsPageTitle: "مجموعة العطور", productsPageText: "تصفّح العطور حسب الفئة أو الإلهام، وافتح صفحة كل عطر لمعرفة تفاصيله والتواصل لطلبه.",
    productDetails: "تفاصيل العطر", inspirationLabel: "الإلهام", productCode: "رمز العطر",
    availabilityLabel: "السعر والتوفر", availabilityText: "عند الاستفسار عبر WhatsApp",
    notesMissing: "تفاصيل النوتات غير متوفرة حالياً.", sizeMissing: "الحجم غير محدد في الكتالوغ.",
    detailMissing: "لم يتم العثور على هذا العطر. ارجع إلى مجموعة العطور لاختيار عطر متوفر.",
    contactPageTitle: "تواصل معنا", contactPageText: "للطلب أو الاستفسار عن عطر، راسلنا مباشرة عبر WhatsApp.",
    contactWhatsApp: "ابدأ طلبك عبر WhatsApp", contactInstagram: "تابعنا على Instagram",
    contactCall: "اتصل بنا", addressNote: "المغرب", backToProducts: "العودة إلى العطور",
    illustrativePhoto: "الصورة توضيحية، ويتم تأكيد السعر والتوفر عبر WhatsApp.",
    footerLinks: "روابط سريعة",
    heroEyebrow: "عطر يترك أثراً", heroTitle: "لكل حضورٍ<br><em>حكاية عطر.</em>",
    heroText: "اكتشفوا مجموعة مختارة من الروائح، وتعرّفوا على تفاصيل كل عطر قبل التواصل معنا.",
    discover: "اكتشف المجموعة", ourStory: "قصتنا", heroNote: "اختيارات تلائم لحظاتك",
    heroCaption: "فنّ التفاصيل", stampTop: "عالم", stampBottom: "من العطور", scroll: "اكتشف المزيد",
    collectionEyebrow: "اختياراتنا", collectionTitle: "اعثر على <em>عطرك.</em>",
    collectionText: "تصفّح العطور حسب الرائحة أو الماركة، وافتح التفاصيل لتسألنا مباشرة.",
    searchPlaceholder: "ابحث عن عطر أو ماركة", categoryLabel: "الفئة", brandLabel: "الماركة",
    favoritesOnly: "المفضلة", sampleNotice: "الأسماء والأكواد من الكتالوغ؛ الصور توضيحية",
    emptyState: "لا توجد نتائج مطابقة. جرّب تغيير البحث أو الفلاتر.",
    brandsEyebrow: "من الكتالوغ الرجالي", brandsTitle: "إلهامات <em>من الكتالوغ.</em>",
    brandsText: "أسماء الماركات هنا كما وردت في قسم الإلهامات من الكتالوغ الرجالي.",
    aboutEyebrow: "عن المشروع", aboutTitle: "العطر ليس تفصيلاً،<br><em>بل إحساس.</em>",
    aboutText: "مساحة لاكتشاف العطور والتعرّف على روائحها وماركاتها. نعرض لكم تفاصيل كل اختيار، ونبقى قريبين منكم للإجابة عن استفساراتكم مباشرة.",
    talkToUs: "لنتحدث معاً", aboutSeal: "روائح<br>وقصص",
    featureQuality: "جودة المنتجات", featureQualityText: "تفاصيل واضحة تساعدك على اختيار ما يناسبك.",
    featureVariety: "تنوع العطور", featureVarietyText: "روائح وماركات متعددة، لتجد ما يعبّر عنك.",
    featureService: "خدمة قريبة", featureServiceText: "تواصل مباشر للإجابة عن استفساراتك.",
    featureContact: "طلب مباشر", featureContactText: "اختر العطر وأرسل طلبك مباشرة عبر WhatsApp.",
    contactEyebrow: "نحن هنا من أجلك", contactTitle: "وجدت عطرك؟<br><em>لنتحدث عنه.</em>",
    contactText: "للاستفسار عن العطور أو تفاصيلها، تواصل معنا مباشرة.",
    whatsappCta: "تواصل عبر WhatsApp", phoneLabel: "الهاتف", addressLabel: "العنوان", address: "الدواديات، مراكش",
    footerNote: "عطور مختارة، وتواصل يقرّب المسافة.", rights: "جميع الحقوق محفوظة.",
    notesLabel: "النوتات العطرية", sizeLabel: "الحجم", askAbout: "استفسر عن العطر",
    priceDisclaimer: "الثمن والتوفر عند الاستفسار.",
    allCategories: "كل الفئات", allBrands: "كل الماركات", resultCountOne: "عطر واحد",
    resultCountTwo: "عطران", resultCountFew: "عطور", resultCountMany: "عطر", resultCountNone: "لا توجد عطور",
    categoryMen: "رجالي", inspirationFrom: "مستوحى من",
    acquaDiParma: "Acqua di Parma", alHaramain: "Al Haramain", alRehab: "Al Rehab", amouage: "Amouage",
    discoverPerfume: "اكتشف العطر", reference: "المرجع", addToFavorites: "أضف للمفضلة",
    removeFromFavorites: "أزل من المفضلة", whatsappMessage: "مرحباً، أود الاستفسار عن"
  },
  fr: {
    announcement: "Le détail de votre parfum commence ici — contactez-nous",
    brand: "ZAKI PARFUM", brandTag: "Votre choix parfumé", navHome: "Accueil", navPerfumes: "Parfums",
    navBrands: "Marques", navAbout: "À propos", navContact: "Contact", whatsapp: "Nous contacter",
    menuOpen: "Ouvrir le menu", menuClose: "Fermer le menu",
    searchAction: "Rechercher", quickBrandsLabel: "Inspirations du catalogue",
    homeTitle: "Découvrez votre parfum", allPerfumes: "Voir tous les parfums", orderNow: "Commander sur WhatsApp",
    productsPageTitle: "Collection de parfums", productsPageText: "Explorez les parfums par catégorie ou inspiration. Ouvrez la fiche de chaque parfum pour consulter ses détails et le commander.",
    productDetails: "Détails du parfum", inspirationLabel: "Inspiration", productCode: "Référence",
    availabilityLabel: "Prix et disponibilité", availabilityText: "Sur demande via WhatsApp",
    notesMissing: "Notes olfactives non renseignées.", sizeMissing: "Contenance non précisée dans le catalogue.",
    detailMissing: "Ce parfum est introuvable. Retournez à la collection pour choisir un parfum disponible.",
    contactPageTitle: "Contactez-nous", contactPageText: "Pour commander ou obtenir des informations, écrivez-nous directement sur WhatsApp.",
    contactWhatsApp: "Commander sur WhatsApp", contactInstagram: "Suivez-nous sur Instagram",
    contactCall: "Nous appeler", addressNote: "Maroc", backToProducts: "Retour aux parfums",
    illustrativePhoto: "Visuel illustratif. Prix et disponibilité à confirmer sur WhatsApp.",
    footerLinks: "Liens rapides",
    heroEyebrow: "Un parfum, une empreinte", heroTitle: "Chaque présence<br><em>a son parfum.</em>",
    heroText: "Découvrez une sélection de fragrances et apprenez-en plus sur chaque parfum avant de nous contacter.",
    discover: "Découvrir la collection", ourStory: "Notre histoire", heroNote: "Des choix pour vos instants",
    heroCaption: "L’art du détail", stampTop: "L’univers", stampBottom: "du parfum", scroll: "Découvrir",
    collectionEyebrow: "Notre sélection", collectionTitle: "Trouvez <em>votre parfum.</em>",
    collectionText: "Explorez les parfums par famille ou par marque, puis contactez-nous pour en savoir plus.",
    searchPlaceholder: "Rechercher un parfum ou une marque", categoryLabel: "Catégorie", brandLabel: "Marque",
    favoritesOnly: "Favoris", sampleNotice: "Noms et références du catalogue ; visuels illustratifs",
    emptyState: "Aucun résultat. Essayez de modifier votre recherche ou vos filtres.",
    brandsEyebrow: "Catalogue homme", brandsTitle: "Des inspirations <em>du catalogue.</em>",
    brandsText: "Les marques sont présentées comme inspirations dans le catalogue homme.",
    aboutEyebrow: "À propos", aboutTitle: "Le parfum n’est pas un détail,<br><em>c’est une émotion.</em>",
    aboutText: "Un espace pour découvrir des parfums, leurs notes et leurs marques. Nous présentons chaque sélection et restons disponibles pour répondre directement à vos questions.",
    talkToUs: "Parlons-en", aboutSeal: "Senteurs<br>& histoires",
    featureQuality: "Qualité des produits", featureQualityText: "Des informations claires pour guider votre choix.",
    featureVariety: "Variété de parfums", featureVarietyText: "Des senteurs et des marques variées à découvrir.",
    featureService: "À votre écoute", featureServiceText: "Un contact direct pour répondre à vos questions.",
    featureContact: "Commande directe", featureContactText: "Choisissez un parfum et envoyez votre demande sur WhatsApp.",
    contactEyebrow: "Nous sommes à votre écoute", contactTitle: "Vous avez trouvé ?<br><em>Parlons-en.</em>",
    contactText: "Une question sur un parfum ou ses détails ? Contactez-nous directement.",
    whatsappCta: "Contacter sur WhatsApp", phoneLabel: "Téléphone", addressLabel: "Adresse", address: "Daoudiate, Marrakech",
    footerNote: "Des parfums choisis, un contact tout proche.", rights: "Tous droits réservés.",
    notesLabel: "Notes olfactives", sizeLabel: "Contenance", askAbout: "Se renseigner",
    priceDisclaimer: "Prix et disponibilité sur demande.",
    allCategories: "Toutes les catégories", allBrands: "Toutes les marques",
    resultCountOne: "parfum", resultCountTwo: "parfums", resultCountFew: "parfums",
    resultCountMany: "parfums", resultCountNone: "Aucun parfum",
    categoryMen: "Homme", inspirationFrom: "Inspiré par",
    acquaDiParma: "Acqua di Parma", alHaramain: "Al Haramain", alRehab: "Al Rehab", amouage: "Amouage",
    discoverPerfume: "Découvrir", reference: "Réf.", addToFavorites: "Ajouter aux favoris",
    removeFromFavorites: "Retirer des favoris", whatsappMessage: "Bonjour, je souhaite des informations sur"
  }
};

let language = loadLanguage();
let favorites = loadFavorites();
let showFavoritesOnly = false;

const grid = document.querySelector("#perfume-grid");
const searchInput = document.querySelector("#perfume-search");
const categoryFilter = document.querySelector("#category-filter");
const brandFilter = document.querySelector("#brand-filter");
const resultsCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
const favoritesButton = document.querySelector(".favorites-filter");
const collection = document.querySelector("#collection");

function loadLanguage() {
  try {
    return localStorage.getItem("perfume-showcase-language") === "fr" ? "fr" : "ar";
  } catch (error) {
    console.error("Could not read the saved language.", error);
    return "ar";
  }
}

function saveLanguage() {
  try {
    localStorage.setItem("perfume-showcase-language", language);
  } catch (error) {
    console.error("Could not save the selected language.", error);
  }
}

function loadFavorites() {
  try {
    const stored = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
    return new Set(Array.isArray(stored) ? stored.filter((id) => typeof id === "string") : []);
  } catch (error) {
    console.error("Could not read saved favorites.", error);
    return new Set();
  }
}

function saveFavorites() {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify([...favorites]));
  } catch (error) {
    console.error("Could not save favorites.", error);
  }
}

function translate(key) {
  return translations[language][key] || key;
}

function populateFilters() {
  if (!categoryFilter || !brandFilter) return;
  const categories = ["men"];
  const categoryOptions = [["", translate("allCategories")], ...categories.map((category) => [category, translate(`category${capitalize(category)}`)])];
  const brandOptions = [["", translate("allBrands")], ...[...new Set(perfumes.map((perfume) => perfume.brand))].map((brand) => [brand, translate(brand)])];
  const selectedCategory = categoryFilter.value;
  const selectedBrand = brandFilter.value;
  categoryFilter.replaceChildren(...categoryOptions.map(([value, label]) => createOption(value, label, value === selectedCategory)));
  brandFilter.replaceChildren(...brandOptions.map(([value, label]) => createOption(value, label, value === selectedBrand)));
}

function createOption(value, label, selected) {
  const option = document.createElement("option");
  option.value = value;
  option.textContent = label;
  option.selected = selected;
  return option;
}

function capitalize(text) {
  return text[0].toUpperCase() + text.slice(1);
}

function applyTranslations() {
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  const titleKey = document.body.dataset.titleKey || "homeTitle";
  document.title = `${translate(titleKey)} — Zaki Parfum`;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    element.innerHTML = translate(key);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = translate(element.dataset.i18nPlaceholder);
  });
  const languageSwitch = document.querySelector(".language-switch");
  if (languageSwitch) {
    languageSwitch.textContent = language === "ar" ? "FR" : "AR";
    languageSwitch.setAttribute("aria-label", language === "ar" ? "Passer en français" : "التغيير إلى العربية");
  }
  const menuToggle = document.querySelector(".menu-toggle");
  if (menuToggle) {
    menuToggle.setAttribute("aria-label", translate(menuToggle.getAttribute("aria-expanded") === "true" ? "menuClose" : "menuOpen"));
  }
  if (categoryFilter) categoryFilter.setAttribute("aria-label", translate("categoryLabel"));
  if (brandFilter) brandFilter.setAttribute("aria-label", translate("brandLabel"));
  populateFilters();
  renderPerfumes();
  renderBrands();
  window.dispatchEvent(new CustomEvent("site-language-change", { detail: { language } }));
}

function renderPerfumes() {
  if (!grid || !searchInput || !categoryFilter || !brandFilter || !emptyState || !resultsCount || !favoritesButton) return;
  const query = searchInput.value.trim().toLocaleLowerCase();
  const filtered = perfumes.filter((perfume) => {
    const matchesQuery = [perfume.name[language], translate(perfume.brand), perfume.description[language]]
      .some((value) => value.toLocaleLowerCase().includes(query));
    return matchesQuery &&
      (!categoryFilter.value || perfume.category === categoryFilter.value) &&
      (!brandFilter.value || perfume.brand === brandFilter.value) &&
      (!showFavoritesOnly || favorites.has(perfume.id));
  });

  grid.replaceChildren(...filtered.map((perfume, index) => createPerfumeCard(perfume, index)));
  emptyState.hidden = filtered.length !== 0;
  resultsCount.textContent = formatResultsCount(filtered.length);
  favoritesButton.setAttribute("aria-pressed", String(showFavoritesOnly));
  favoritesButton.querySelector("span:first-child").textContent = showFavoritesOnly ? "♥" : "♡";
  document.querySelectorAll("[data-brand-filter]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.brandFilter === brandFilter.value));
  });
}

function formatResultsCount(count) {
  if (count === 0) return translate("resultCountNone");
  if (language === "fr") return `${count} ${translate(count === 1 ? "resultCountOne" : "resultCountTwo")}`;
  if (count === 1) return translate("resultCountOne");
  if (count === 2) return translate("resultCountTwo");
  return `${count} ${translate(count <= 10 ? "resultCountFew" : "resultCountMany")}`;
}

function createPerfumeCard(perfume, index) {
  const card = document.createElement("article");
  card.className = "perfume-card";
  card.style.animationDelay = `${index * 55}ms`;
  const imageWrap = document.createElement("div");
  imageWrap.className = "product-image-wrap";
  const image = document.createElement("img");
  image.src = perfume.image;
  image.alt = perfume.imageAlt[language];
  image.loading = "lazy";
  const tag = document.createElement("span");
  tag.className = "product-tag";
  tag.textContent = `${translate("reference")} ${perfume.id}`;
  const favorite = document.createElement("button");
  favorite.type = "button";
  favorite.className = "favorite-button";
  favorite.textContent = favorites.has(perfume.id) ? "♥" : "♡";
  favorite.setAttribute("aria-pressed", String(favorites.has(perfume.id)));
  favorite.setAttribute("aria-label", favorites.has(perfume.id) ? translate("removeFromFavorites") : translate("addToFavorites"));
  favorite.addEventListener("click", () => toggleFavorite(perfume.id));
  imageWrap.append(image, tag, favorite);

  const info = document.createElement("div");
  info.className = "card-info";
  const brand = document.createElement("span");
  brand.className = "card-brand";
  brand.textContent = `${translate("inspirationFrom")} ${translate(perfume.brand)}`;
  const titleRow = document.createElement("div");
  titleRow.className = "card-title-row";
  const title = document.createElement("h3");
  title.textContent = perfume.name[language];
  titleRow.append(title);
  const description = document.createElement("p");
  description.className = "card-description";
  description.textContent = perfume.description[language];
  const discover = document.createElement("a");
  discover.href = `perfume.html?id=${encodeURIComponent(perfume.id)}`;
  discover.className = "card-discover";
  const discoverText = document.createElement("span");
  discoverText.textContent = translate("discoverPerfume");
  const arrow = document.createElement("span");
  arrow.textContent = "↗";
  discover.append(discoverText, arrow);
  info.append(brand, titleRow, description, discover);
  card.append(imageWrap, info);
  return card;
}

function renderBrands() {
  const brandList = document.querySelector("#brand-list");
  if (!brandList) return;
  const brandKeys = [...new Set(perfumes.map((perfume) => perfume.brand))];
  brandList.replaceChildren(...brandKeys.map((brand, index) => {
    const item = document.createElement("div");
    item.className = "brand-item";
    const initial = document.createElement("span");
    initial.className = "brand-initial";
    initial.textContent = `0${index + 1}`;
    const name = document.createElement("span");
    name.textContent = translate(brand);
    item.append(initial, name);
    return item;
  }));
}

function toggleFavorite(id) {
  const added = !favorites.has(id);
  if (added) favorites.add(id);
  else favorites.delete(id);
  saveFavorites();
  renderPerfumes();
}

if (searchInput) searchInput.addEventListener("input", renderPerfumes);
const heroSearchForm = document.querySelector("#hero-search-form");
if (heroSearchForm) {
  heroSearchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    collection.scrollIntoView({ behavior: "smooth" });
    searchInput.focus({ preventScroll: true });
  });
}
if (categoryFilter) categoryFilter.addEventListener("change", renderPerfumes);
if (brandFilter) brandFilter.addEventListener("change", renderPerfumes);
document.querySelectorAll("[data-brand-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    if (!searchInput || !categoryFilter || !brandFilter || !collection) return;
    searchInput.value = "";
    categoryFilter.value = "";
    brandFilter.value = button.dataset.brandFilter;
    renderPerfumes();
    collection.scrollIntoView({ behavior: "smooth" });
  });
});
if (favoritesButton) favoritesButton.addEventListener("click", () => {
  showFavoritesOnly = !showFavoritesOnly;
  renderPerfumes();
});
const languageSwitch = document.querySelector(".language-switch");
if (languageSwitch) languageSwitch.addEventListener("click", () => {
  language = language === "ar" ? "fr" : "ar";
  saveLanguage();
  applyTranslations();
});
const menuToggle = document.querySelector(".menu-toggle");
if (menuToggle) menuToggle.addEventListener("click", (event) => {
  const button = event.currentTarget;
  const navigation = document.querySelector(".main-nav");
  const isExpanded = button.getAttribute("aria-expanded") === "true";
  button.setAttribute("aria-expanded", String(!isExpanded));
  button.setAttribute("aria-label", translate(!isExpanded ? "menuClose" : "menuOpen"));
  navigation.classList.toggle("is-open", !isExpanded);
});
document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelector(".main-nav").classList.remove("is-open");
    if (menuToggle) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", translate("menuOpen"));
    }
  });
});
const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
document.querySelectorAll('a[href^="https://www.instagram.com/"]').forEach((link) => {
  link.href = INSTAGRAM_URL;
});
applyTranslations();
