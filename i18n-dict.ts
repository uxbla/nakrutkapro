// UI strings. The English text is the key itself, so an untranslated string
// simply shows in English. Add a language by adding one more entry below.

export const LANGS = [
  { code: "en", label: "English" },
  { code: "uz", label: "O'zbekcha" },
  { code: "ru", label: "Русский" },
  { code: "tr", label: "Türkçe" },
] as const;

export type LangCode = (typeof LANGS)[number]["code"];

type Dict = Record<string, string>;

export const DICT: Record<Exclude<LangCode, "en">, Dict> = {
  uz: {
    "Home": "Bosh sahifa",
    "Tasks": "Vazifalar",
    "Orders": "Buyurtmalar",
    "Wallet": "Hamyon",
    "Referrals": "Referallar",
    "Alerts": "Bildirishnomalar",
    "Profile": "Profil",
    "Operator": "Operator",
    "More": "Yana",
    "Balance": "Balans",
    "coins": "tanga",
    "Light": "Yorug'",
    "Dark": "Qorong'i",
    "Switch to dark mode": "Qorong'i rejimga o'tish",
    "Switch to light mode": "Yorug' rejimga o'tish",
    "Language": "Til",
  },
  ru: {
    "Home": "Главная",
    "Tasks": "Задания",
    "Orders": "Заказы",
    "Wallet": "Кошелёк",
    "Referrals": "Рефералы",
    "Alerts": "Уведомления",
    "Profile": "Профиль",
    "Operator": "Оператор",
    "More": "Ещё",
    "Balance": "Баланс",
    "coins": "монет",
    "Light": "Светлая",
    "Dark": "Тёмная",
    "Switch to dark mode": "Включить тёмную тему",
    "Switch to light mode": "Включить светлую тему",
    "Language": "Язык",
  },
  tr: {
    "Home": "Ana sayfa",
    "Tasks": "Görevler",
    "Orders": "Siparişler",
    "Wallet": "Cüzdan",
    "Referrals": "Davetler",
    "Alerts": "Bildirimler",
    "Profile": "Profil",
    "Operator": "Operatör",
    "More": "Daha",
    "Balance": "Bakiye",
    "coins": "jeton",
    "Light": "Açık",
    "Dark": "Koyu",
    "Switch to dark mode": "Koyu moda geç",
    "Switch to light mode": "Açık moda geç",
    "Language": "Dil",
  },
};
