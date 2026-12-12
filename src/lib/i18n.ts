
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import arCommon from "@/locales/ar/common.json";
import arNavigation from "@/locales/ar/navigation.json";

import enCommon from "@/locales/en/common.json";
import enNavigation from "@/locales/en/navigation.json";

import arAuth from "@/locales/ar/auth.json";
import enAuth from "@/locales/en/auth.json";

import arRooms from "@/locales/ar/rooms.json";
import enRooms from "@/locales/en/rooms.json";

export const DEFAULT_LANGUAGE = "ar";

export const LANGUAGE_STORAGE_KEY = "royal-pms-language";

export const SUPPORTED_LANGUAGES = ["ar", "en"] as const;

export type SupportedLanguage =
  (typeof SUPPORTED_LANGUAGES)[number];

export const resources = {
  ar: {
    common: arCommon,
    navigation: arNavigation,
    auth: arAuth,
    rooms: arRooms,
  },
  en: {
    common: enCommon,
    navigation: enNavigation,
    auth: enAuth,
    rooms: enRooms,
  },
} as const;

// Validate supported languages
function isSupportedLanguage(
  language: unknown
): language is SupportedLanguage {
  return SUPPORTED_LANGUAGES.some(
    (supported) => supported === language
  );
}

// Get saved language
function getStoredLanguage(): SupportedLanguage {
  try {
    const storedLanguage = localStorage.getItem(
      LANGUAGE_STORAGE_KEY
    );

    if (isSupportedLanguage(storedLanguage)) {
      return storedLanguage;
    }
  } catch {
    // Storage may be unavailable
  }

  return DEFAULT_LANGUAGE;
}

// Save language when changed
i18n.on("languageChanged", (language) => {
  if (!isSupportedLanguage(language)) return;

  try {
    localStorage.setItem(
      LANGUAGE_STORAGE_KEY,
      language
    );
  } catch {
    // Continue without persistence
  }
});

// Initialize i18next
void i18n.use(initReactI18next).init({
  resources,

  lng: getStoredLanguage(),

  fallbackLng: DEFAULT_LANGUAGE,

  supportedLngs: [...SUPPORTED_LANGUAGES],

  defaultNS: "common",

  ns: ["common", "navigation", "auth", "rooms"],

  interpolation: {
    escapeValue: false,
  },

  react: {
    useSuspense: false,
  },
});

export default i18n;
