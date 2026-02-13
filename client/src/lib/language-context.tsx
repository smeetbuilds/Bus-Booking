import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

type Language = "en" | "hi";

const translations: Record<string, Record<Language, string>> = {
  "nav.home": { en: "Home", hi: "\u0918\u0930" },
  "nav.trackPnr": { en: "Track PNR", hi: "PNR \u091F\u094D\u0930\u0948\u0915 \u0915\u0930\u0947\u0902" },
  "nav.help": { en: "Help", hi: "\u0938\u0939\u093E\u092F\u0924\u093E" },
  "nav.login": { en: "Login", hi: "\u0932\u0949\u0917\u093F\u0928" },
  "nav.admin": { en: "Admin", hi: "\u090F\u0921\u094D\u092E\u093F\u0928" },
  "nav.about": { en: "About Us", hi: "\u0939\u092E\u093E\u0930\u0947 \u092C\u093E\u0930\u0947 \u092E\u0947\u0902" },
  "nav.contact": { en: "Contact Us", hi: "\u0938\u0902\u092A\u0930\u094D\u0915 \u0915\u0930\u0947\u0902" },
  "home.title": { en: "Book Bus Tickets Online", hi: "\u0911\u0928\u0932\u093E\u0907\u0928 \u092C\u0938 \u091F\u093F\u0915\u091F \u092C\u0941\u0915 \u0915\u0930\u0947\u0902" },
  "home.subtitle": { en: "India's most trusted bus booking platform", hi: "\u092D\u093E\u0930\u0924 \u0915\u093E \u0938\u092C\u0938\u0947 \u092D\u0930\u094B\u0938\u0947\u092E\u0902\u0926 \u092C\u0938 \u092C\u0941\u0915\u093F\u0902\u0917 \u092A\u094D\u0932\u0947\u091F\u092B\u0949\u0930\u094D\u092E" },
  "home.from": { en: "From", hi: "\u0915\u0939\u093E\u0901 \u0938\u0947" },
  "home.to": { en: "To", hi: "\u0915\u0939\u093E\u0901 \u0924\u0915" },
  "home.date": { en: "Date of Journey", hi: "\u092F\u093E\u0924\u094D\u0930\u093E \u0915\u0940 \u0924\u093F\u0925\u093F" },
  "home.search": { en: "Search Buses", hi: "\u092C\u0938 \u0916\u094B\u091C\u0947\u0902" },
  "home.popularRoutes": { en: "Popular Routes", hi: "\u0932\u094B\u0915\u092A\u094D\u0930\u093F\u092F \u092E\u093E\u0930\u094D\u0917" },
  "home.offers": { en: "Offers & Deals", hi: "\u0911\u092B\u0930 \u0914\u0930 \u0921\u0940\u0932" },
  "home.recentSearches": { en: "Recent Searches", hi: "\u0939\u093E\u0932 \u0915\u0940 \u0916\u094B\u091C\u0947\u0902" },
  "search.results": { en: "buses found", hi: "\u092C\u0938\u0947\u0902 \u092E\u093F\u0932\u0940\u0902" },
  "search.noResults": { en: "No buses found", hi: "\u0915\u094B\u0908 \u092C\u0938 \u0928\u0939\u0940\u0902 \u092E\u093F\u0932\u0940" },
  "search.filters": { en: "Filters", hi: "\u092B\u093C\u093F\u0932\u094D\u091F\u0930" },
  "search.viewSeats": { en: "View Seats", hi: "\u0938\u0940\u091F\u0947\u0902 \u0926\u0947\u0916\u0947\u0902" },
  "search.compare": { en: "Compare", hi: "\u0924\u0941\u0932\u0928\u093E \u0915\u0930\u0947\u0902" },
  "search.seatsLeft": { en: "seats left", hi: "\u0938\u0940\u091F\u0947\u0902 \u092C\u093E\u0915\u0940" },
  "book.selectSeats": { en: "Select Seats", hi: "\u0938\u0940\u091F\u0947\u0902 \u091A\u0941\u0928\u0947\u0902" },
  "book.continue": { en: "Continue", hi: "\u0906\u0917\u0947 \u092C\u0922\u093C\u0947\u0902" },
  "book.joinWaitlist": { en: "Join Waitlist", hi: "\u092A\u094D\u0930\u0924\u0940\u0915\u094D\u0937\u093E \u0938\u0942\u091A\u0940 \u092E\u0947\u0902 \u0936\u093E\u092E\u093F\u0932 \u0939\u094B\u0902" },
  "payment.title": { en: "Payment", hi: "\u092D\u0941\u0917\u0924\u093E\u0928" },
  "payment.couponPlaceholder": { en: "Enter coupon code", hi: "\u0915\u0942\u092A\u0928 \u0915\u094B\u0921 \u0926\u0930\u094D\u091C \u0915\u0930\u0947\u0902" },
  "payment.apply": { en: "Apply", hi: "\u0932\u093E\u0917\u0942 \u0915\u0930\u0947\u0902" },
  "payment.pay": { en: "Pay Now", hi: "\u0905\u092D\u0940 \u092D\u0941\u0917\u0924\u093E\u0928 \u0915\u0930\u0947\u0902" },
  "confirm.title": { en: "Booking Confirmed!", hi: "\u092C\u0941\u0915\u093F\u0902\u0917 \u0915\u0940 \u092A\u0941\u0937\u094D\u091F\u093F!" },
  "loyalty.title": { en: "Loyalty & Rewards", hi: "\u0932\u0949\u092F\u0932\u094D\u091F\u0940 \u0914\u0930 \u0930\u093F\u0935\u0949\u0930\u094D\u0921\u094D\u0938" },
  "loyalty.points": { en: "Points", hi: "\u0905\u0902\u0915" },
  "referral.title": { en: "Refer & Earn", hi: "\u0930\u0947\u092B\u0930 \u0914\u0930 \u0915\u092E\u093E\u090F\u0902" },
  "footer.aboutUs": { en: "About Us", hi: "\u0939\u092E\u093E\u0930\u0947 \u092C\u093E\u0930\u0947 \u092E\u0947\u0902" },
  "footer.contactUs": { en: "Contact Us", hi: "\u0938\u0902\u092A\u0930\u094D\u0915 \u0915\u0930\u0947\u0902" },
  "footer.faq": { en: "FAQ", hi: "\u0905\u0915\u094D\u0938\u0930 \u092A\u0942\u091B\u0947 \u091C\u093E\u0928\u0947 \u0935\u093E\u0932\u0947 \u0938\u0935\u093E\u0932" },
  "footer.terms": { en: "Terms & Conditions", hi: "\u0928\u093F\u092F\u092E \u0914\u0930 \u0936\u0930\u094D\u0924\u0947\u0902" },
  "footer.privacy": { en: "Privacy Policy", hi: "\u0917\u094B\u092A\u0928\u0940\u092F\u0924\u093E \u0928\u0940\u0924\u093F" },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  language: "en",
  setLanguage: () => {},
  t: (key) => key,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    return (localStorage.getItem("bb_lang") as Language) || "en";
  });

  useEffect(() => {
    localStorage.setItem("bb_lang", language);
  }, [language]);

  const setLanguage = (lang: Language) => setLanguageState(lang);

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
