import { createI18n } from "vue-i18n";
import translations from "@/language/index.js";
import router from "@/router/router.js";

const DEFAULT_LANGUAGE = "en-US";

const i18n = createI18n({
  locale: DEFAULT_LANGUAGE,
  messages: translations,
});

router.afterEach(() => {
  const newLang = router.currentRoute.value.params.lang;
  const storedLanguage = localStorage.getItem("lang") || DEFAULT_LANGUAGE;
  i18n.global.locale = newLang || storedLanguage;
  localStorage.setItem("lang", i18n.global.locale);
});

export default i18n;
