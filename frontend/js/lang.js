const translations = {
  en: {
    heroTitle: "New Collection",
    heroText: "Stylish hoodies and t-shirts",
    addToCart: "Add to cart"
  },
  ru: {
    heroTitle: "Новая коллекция",
    heroText: "Стильные худи и футболки",
    addToCart: "Добавить в корзину"
  },
  am: {
    heroTitle: "Նոր հավաքածու",
    heroText: "Նորաձև հուդիներ և շապիկներ",
    addToCart: "Ավելացնել զամբյուղում"
  }
};

const langSelect = document.getElementById("langSelect");

function translatePage(lang) {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    el.textContent = translations[lang][key];
  });
}

langSelect.addEventListener("change", () => {
  translatePage(langSelect.value);
});

// default language
translatePage("en");
