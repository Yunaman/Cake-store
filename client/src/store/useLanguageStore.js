import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useLanguageStore = create(
  persist(
    (set) => ({
      language: 'en', // 'en' or 'ar'
      
      setLanguage: (lang) => {
        set({ language: lang });
        // Update HTML dir attribute for RTL
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = lang;
      },
      
      toggleLanguage: () => {
        set((state) => {
          const newLang = state.language === 'en' ? 'ar' : 'en';
          document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
          document.documentElement.lang = newLang;
          return { language: newLang };
        });
      },
    }),
    {
      name: 'language-storage',
    }
  )
);

export default useLanguageStore;
