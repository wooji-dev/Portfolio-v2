import { useEffect, useLayoutEffect, useState } from "react";

export type Language = "ko" | "en";
const preference = "wooji.portfolio.language";

const metadata = {
  ko: {
    name: "우정인",
    description:
      "우정인 풀스택 개발자 포트폴리오. 커머스 프론트엔드, 금융 플랫폼, AI 자동화 프로젝트와 개발 경험을 소개합니다.",
  },
  en: {
    name: "Jungin Woo",
    description:
      "Full-stack developer Jungin Woo’s portfolio of e-commerce, financial services and AI automation projects.",
  },
};

function getLanguage(): Language {
  const requested = new URLSearchParams(location.search).get("lang");
  if (requested === "en" || requested === "ko") return requested;
  try {
    return localStorage.getItem(preference) === "en" ? "en" : "ko";
  } catch {
    return "ko";
  }
}

export function useLanguage() {
  const [language, setLanguage] = useState(getLanguage);
  useEffect(() => {
    const sync = () => setLanguage(getLanguage());
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  useLayoutEffect(() => {
    const { name, description } = metadata[language];
    document.documentElement.lang = language;
    document.title = name + " | Full-stack Developer";
    document
      .querySelector('meta[name="author"]')
      ?.setAttribute("content", name);
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", description);
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute("content", document.title);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute("content", description);
  }, [language]);
  function choose(next: Language) {
    setLanguage(next);
    try {
      localStorage.setItem(preference, next);
    } catch {
      /* Storage may be blocked. */
    }
    const url = new URL(location.href);
    url.searchParams.set("lang", next);
    if (url.protocol === "http:" || url.protocol === "https:")
      history.replaceState(history.state, "", url);
  }
  return { language, choose };
}
