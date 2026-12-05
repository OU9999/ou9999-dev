"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import type { AppLocale } from "@/i18n/config";

interface GiscusCommentProps {
  locale: AppLocale;
}

const GiscusComment = ({ locale }: GiscusCommentProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const t = useTranslations("Comments");
  const isProduction = process.env.NODE_ENV === "production";

  /**
   * production에서 현재 출처의 테마와 글 언어로 댓글 iframe을 생성하고 이동 시 정리함.
   */
  useEffect(() => {
    if (!isProduction) return;
    const container = ref.current;
    if (!container) return;

    const scriptElem = document.createElement("script");
    scriptElem.src = "https://giscus.app/client.js";
    scriptElem.async = true;
    scriptElem.crossOrigin = "anonymous";

    scriptElem.setAttribute("data-repo", "OU9999/ou9999-dev");
    scriptElem.setAttribute("data-repo-id", "R_kgDOLGbLOA");
    scriptElem.setAttribute("data-category", "General");
    scriptElem.setAttribute("data-category-id", "DIC_kwDOLGbLOM4Ccupn");
    scriptElem.setAttribute("data-mapping", "pathname");
    scriptElem.setAttribute("data-strict", "0");
    scriptElem.setAttribute("data-reactions-enabled", "1");
    scriptElem.setAttribute("data-emit-metadata", "0");
    scriptElem.setAttribute("data-input-position", "bottom");
    const themeUrl = new URL("/styles/giscus-mineral.css", window.location.origin);
    scriptElem.setAttribute("data-theme", themeUrl.href);
    scriptElem.setAttribute("data-lang", locale);

    container.appendChild(scriptElem);
    return () => container.replaceChildren();
  }, [isProduction, locale]);

  return (
    <section
      aria-labelledby="comments-heading"
      className="mt-12 border-t border-google-paper/12 pt-8 md:mt-16 md:pt-10"
    >
      <h2
        id="comments-heading"
        className="mb-6 font-sans text-[22px] font-normal leading-8 text-google-paper md:text-[24px] md:leading-[34px]"
      >
        {t("heading")}
      </h2>
      <div ref={ref} />
    </section>
  );
};

export { GiscusComment };
