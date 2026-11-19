import React, { useCallback, useEffect, useMemo, useState } from "react";
import { LanguageContext } from "./context";
import { translations } from "./translations";

function readInitialLanguage() {
  const saved = window.localStorage.getItem("lang");
  if (saved === "id" || saved === "en") return saved;
  return navigator.language?.toLowerCase().startsWith("id") ? "id" : "en";
}

export default function LanguageProvider({ children }) {
  const [lang, setLang] = useState(readInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem("lang", lang);
  }, [lang]);

  const t = useCallback(
    (key, vars) => {
      const value = key
        .split(".")
        .reduce(
          (node, part) =>
            node && typeof node === "object" ? node[part] : undefined,
          translations[lang],
        );

      if (typeof value !== "string") return key;
      if (!vars) return value;

      return value.replace(/\{(\w+)\}/g, (match, name) =>
        name in vars ? String(vars[name]) : match,
      );
    },
    [lang],
  );

  const toggleLanguage = useCallback(() => {
    setLang((current) => (current === "en" ? "id" : "en"));
  }, []);

  const value = useMemo(
    () => ({ lang, setLang, toggleLanguage, t }),
    [lang, t, toggleLanguage],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}
