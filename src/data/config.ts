// src/data/config.ts
export const SITE = {
  name: "RentersRente.no",
  url: "https://rentersrente.no",
  defaultLocale: "nb",
  legalName: "RentersRente.no",
  email: "kontakt@rentersrente.no",
  logo: "/logo.svg",
  ogImage: "/og-default.png",
  ogImageWidth: 1200,
  ogImageHeight: 630,
  googleVerification: "",
  bingVerification: "",
  yandexVerification: "",
};

export const SOCIAL = {
  facebook:  "",
  twitter:   "",
  linkedin:  "",
  pinterest: "",
};

export const NAV_LINKS = [
  { key: "nav.calculator", href: "/#kalkulator" },
  { key: "nav.chart",      href: "/#grafen" },
  { key: "nav.scenarios",  href: "/#scenario" },
  { key: "nav.table",      href: "/#tabell" },
  { key: "nav.learn",      href: "/#hva-er" },
  { key: "nav.faq",        href: "/#faq" },
  { key: "nav.blog",       href: "/blog/" },
];

export const FOOTER_LINKS = [
  {
    titleKey: "footer.col.calculators",
    links: [
      { key: "footer.link.compound",   href: "/" },
      { key: "footer.link.bsu",        href: "/" },
      { key: "footer.link.fund",       href: "/" },
      { key: "footer.link.inflation",  href: "/" },
      { key: "footer.link.mortgage",   href: "/" },
    ],
  },
  {
    titleKey: "footer.col.learn",
    links: [
      { key: "footer.link.whatIsCI",   href: "/#hva-er" },
      { key: "footer.link.rule72",     href: "/#hva-er" },
      { key: "footer.link.fundVsBank", href: "/blog/" },
      { key: "footer.link.pension",    href: "/blog/" },
      { key: "footer.link.fire",       href: "/blog/" },
    ],
  },
  {
    titleKey: "footer.col.about",
    links: [
      { key: "footer.link.about",    href: "/about-us/" },
      { key: "footer.link.contact",  href: "/contact-us/" },
      { key: "footer.link.privacy",  href: "/privacy/" },
      { key: "footer.link.terms",    href: "/terms/" },
      { key: "footer.link.sitemap",  href: "/sitemap/" },
    ],
  },
];

export const LOCALES = [
  { code: "nb", label: "Norsk" },
  { code: "en", label: "English" },
  { code: "es", label: "Español" },
  { code: "de", label: "Deutsch" },
  { code: "fr", label: "Français" },
  { code: "it", label: "Italiano" },
  { code: "pt", label: "Português" },
  { code: "ru", label: "Русский" },
  { code: "ar", label: "العربية" },
  { code: "hi", label: "हिन्दी" },
  { code: "bn", label: "বাংলা" },
  { code: "ja", label: "日本語" },
  { code: "ko", label: "한국어" },
  { code: "ms", label: "Melayu" },
  { code: "pl", label: "Polski" },
  { code: "id", label: "Indonesia" },
  { code: "bg", label: "Български" },
  { code: "tr", label: "Türkçe" },
  { code: "sv", label: "Svenska" },
];
