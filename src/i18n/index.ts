import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';
import { I18nManager } from 'react-native';

import en from './locales/en.json';
import ur from './locales/ur.json';

const resources = {
  en: { translation: en },
  ur: { translation: ur },
};

// Get device locale
const locale = Localization.getLocales()[0]?.languageCode || 'en';

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: locale === 'ur' ? 'ur' : 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
    react: {
      useSuspense: false,
    },
  });

// Handle RTL for Urdu
const isRTL = i18n.language === 'ur';
if (I18nManager.isRTL !== isRTL) {
  I18nManager.forceRTL(isRTL);
}

export default i18n;
