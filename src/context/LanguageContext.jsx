"use client";
import { createContext, useEffect, useState, useMemo } from "react";
import fr from "../locales/fr.json";
import en from "../locales/en.json";

export const LanguageContext = createContext({});

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState("fr");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("ag_lang");
      if (saved) setLanguage(saved);
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("ag_lang", language);
    } catch {}
  }, [language]);

  const dict = useMemo(() => (language === "en" ? en : fr), [language]);

  const t = (path, fallback="") => {
    const parts = path.split(".");
    let cur = dict;
    for (const p of parts) {
      if (!cur || typeof cur !== "object" || !(p in cur)) return fallback || path;
      cur = cur[p];
    }
    return typeof cur === "string" ? cur : fallback || path;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}