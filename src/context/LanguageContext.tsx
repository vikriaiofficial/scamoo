"use client";

import { createContext, useContext, useState } from "react";

export type LangCode = "en" | "mr" | "hi";

interface Translations {
  heroBadge: string;
  heroTitleStart: string;
  heroTitleHighlight: string;
  heroSubtitle: string;
  searchPlaceholder: string;
  analyzeBtn: string;
}

const TRANSLATIONS: Record<LangCode, Translations> = {
  en: {
    heroBadge: "Universal AI Scam Shield • No Filters Needed",
    heroTitleStart: "Paste Anything.",
    heroTitleHighlight: "Know If It's Real.",
    heroSubtitle:
      "Drop a link, @instagram handle, UPI ID, phone number, chitfund, or screenshot into one universal bar. Scamoo auto-detects it, runs AI checks, and shows real victim reports.",
    searchPlaceholder:
      "Paste any link, @instagram, UPI ID, phone, chitfund, or drop a screenshot...",
    analyzeBtn: "Analyze",
  },
  mr: {
    heroBadge: "युनिव्हर्सल AI स्कॅम शिल्ड • कोणतेही फिल्टर नको",
    heroTitleStart: "काहीही पेस्ट करा.",
    heroTitleHighlight: "खरे की खोटे ते ओळखा.",
    heroSubtitle:
      "लिंक, @instagram पेज, UPI ID, फोन नंबर, चिटफंड किंवा स्क्रीनशॉट एकाच सर्च बारमध्ये टाका. Scamoo आपोआप ओळखून AI आणि लोकांचे रिपोर्ट दाखवेल.",
    searchPlaceholder:
      "लिंक, @instagram, UPI ID, फोन, चिटफंड किंवा स्क्रीनशॉट येथे टाका...",
    analyzeBtn: "तपासा",
  },
  hi: {
    heroBadge: "यूनिवर्सल AI स्कैम शील्ड • कोई फ़िल्टर नहीं",
    heroTitleStart: "कुछ भी पेस्ट करें.",
    heroTitleHighlight: "असली है या नकली जानें.",
    heroSubtitle:
      "लिंक, @instagram पेज, UPI ID, फ़ोन नंबर, चिटफ़ंड या स्क्रीनशॉट एक ही सर्च बार में डालें. Scamoo अपने आप पहचानकर AI और लोगों की रिपोर्ट दिखाएगा.",
    searchPlaceholder:
      "लिंक, @instagram, UPI ID, फ़ोन, चिटफ़ंड या स्क्रीनशॉट यहाँ डालें...",
    analyzeBtn: "जाँचें",
  },
};

interface LanguageContextValue {
  lang: LangCode;
  setLang: (lang: LangCode) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
  t: TRANSLATIONS.en,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<LangCode>("en");
  return (
    <LanguageContext.Provider
      value={{ lang, setLang, t: TRANSLATIONS[lang] }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
