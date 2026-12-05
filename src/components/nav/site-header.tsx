import Link from "next/link";
import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { getLocalizedPath, type AppLocale } from "@/i18n/config";
import { getTagsFromPosts } from "@/utils/post-util";
import { HeaderBrushFrame } from "./header/header-brush-frame";
import { HeaderNavLink } from "./header/header-nav-link";
import { LocaleSwitchLink } from "./header/locale-switch-link";
import { PopoverButton } from "./header/popover-button";

interface HeaderProps {
  locale: AppLocale;
  homeHrefOverride?: string;
  aboutHrefOverride?: string;
  activePage?: "home" | "about" | "reading";
  selectionBrush?: ReactNode;
  headerFrame?: ReactNode;
}

const Header = async ({ locale, homeHrefOverride, aboutHrefOverride, activePage, selectionBrush, headerFrame }: HeaderProps) => {
  const [t, tagsCount] = await Promise.all([
    getTranslations({ locale, namespace: "Navigation" }),
    getTagsFromPosts(locale),
  ]);
  const homeHref = homeHrefOverride ?? getLocalizedPath(locale, "/");
  const aboutHref = aboutHrefOverride ?? getLocalizedPath(locale, "/about");
  const localeSwitchLabel = locale === "ko" ? t("en") : t("ko");

  return (
    <header className="relative z-40 w-full px-6 pt-5 text-google-paper md:px-8 md:pt-6">
      <nav className="relative mx-auto flex h-[76px] w-full max-w-[1320px] items-center justify-between px-5 md:h-[88px] md:px-7">
        {headerFrame ?? <HeaderBrushFrame />}
        <Link
          href={homeHref}
          aria-label="OU9999 home"
          className="group relative z-10 flex h-11 w-[72px] cursor-pointer items-center justify-center overflow-hidden outline-none focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-google-paper"
        >
          <span
            aria-hidden="true"
            className="block h-full w-full bg-[url('/imgs/header/ou-symbol-negative-space-v1.webp')] bg-[length:116%_auto] bg-center bg-no-repeat grayscale brightness-110 transition-[filter] duration-200 group-hover:brightness-125 md:bg-[length:112%_auto]"
          />
        </Link>

        <div className="relative z-10 hidden items-center gap-10 md:flex">
          <HeaderNavLink href={homeHref} label={t("home")} active={activePage ? activePage === "home" : undefined} selectionBrush={selectionBrush} />
          <HeaderNavLink href={aboutHref} label={t("about")} active={activePage ? activePage === "about" : undefined} selectionBrush={selectionBrush} />
          <LocaleSwitchLink label={localeSwitchLabel} locale={locale} />
        </div>
        <div className="relative z-10 md:hidden">
          <PopoverButton
            aboutHref={aboutHref}
            aboutLabel={t("about")}
            closeLabel={t("closeMenu")}
            homeHref={homeHref}
            homeLabel={t("home")}
            locale={locale}
            localeSwitchLabel={localeSwitchLabel}
            menuLabel={t("menu")}
            openLabel={t("openMenu")}
            tagLabel={t("tag")}
            tags={tagsCount}
          />
        </div>
      </nav>
    </header>
  );
};

export { Header };
