"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { XIcon } from "@/components/svg/x-icon";
import {
  defaultLocale,
  getLocalizedPath,
  type AppLocale,
} from "@/i18n/config";

interface PopoverButtonProps {
  aboutLabel: string;
  aboutHref: string;
  closeLabel: string;
  homeHref: string;
  homeLabel: string;
  locale: AppLocale;
  localeSwitchLabel: string;
  menuLabel: string;
  openLabel: string;
  tagLabel: string;
  tags: MobileMenuTag[];
}

interface MobileMenuTag {
  tag: string;
  count: number;
}

interface MobileMenuLinkProps {
  href: string;
  lang?: string;
  onClick: () => void;
  text: string;
}

interface TagItemProps {
  count: number;
  locale: AppLocale;
  onClick: () => void;
  title: string;
}

const mobileMenuPanelId = "mobile-menu-panel";
const focusableElementSelector =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
const translatablePaths = new Set(["/", "/about", "/popover"]);

const getPathWithoutLocale = (pathname: string): string => {
  if (pathname === "/en") {
    return "/";
  }

  if (pathname.startsWith("/en/")) {
    return pathname.slice(3);
  }

  return pathname;
};

const canPreservePath = (pathname: string): boolean => {
  return (
    translatablePaths.has(pathname) ||
    pathname.startsWith("/p/") ||
    pathname.startsWith("/tags/")
  );
};

const getLocaleSwitchHref = (
  locale: AppLocale,
  pathname: string
): string => {
  const targetLocale = locale === defaultLocale ? "en" : defaultLocale;
  const pathWithoutLocale = getPathWithoutLocale(pathname);

  if (!canPreservePath(pathWithoutLocale)) {
    return getLocalizedPath(targetLocale, "/");
  }

  return getLocalizedPath(targetLocale, pathWithoutLocale);
};

const MobileMenuLink = ({
  href,
  lang,
  onClick,
  text,
}: MobileMenuLinkProps) => {
  return (
    <Link
      href={href}
      lang={lang}
      className="inline-flex min-h-11 min-w-11 items-center justify-center font-brand text-[28px] font-normal leading-9 text-google-paper transition-colors hover:text-white focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-google-paper"
      onClick={onClick}
    >
      {text}
    </Link>
  );
};

const TagItem = ({ count, locale, onClick, title }: TagItemProps) => {
  return (
    <Link
      href={getLocalizedPath(locale, "/tags/" + encodeURIComponent(title))}
      className="group inline-flex min-h-11 min-w-11 items-baseline gap-2 px-2 py-1 font-brand text-base leading-6 text-google-muted transition-colors hover:text-google-paper focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-google-paper"
      onClick={onClick}
    >
      <span className="text-lg uppercase">{title}</span>
      <span className="text-sm text-google-muted transition-colors group-hover:text-google-paper">
        ({count})
      </span>
    </Link>
  );
};

const PopoverButton = ({
  aboutLabel,
  aboutHref,
  closeLabel,
  homeHref,
  homeLabel,
  locale,
  localeSwitchLabel,
  menuLabel,
  openLabel,
  tagLabel,
  tags,
}: PopoverButtonProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const openerButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const targetLocale = locale === defaultLocale ? "en" : defaultLocale;
  const localeSwitchHref = getLocaleSwitchHref(locale, pathname);

  const handleOpenClick = (): void => {
    setIsOpen(true);
  };

  const handleCloseClick = (): void => {
    setIsOpen(false);
  };

  /**
   * Keep the mobile menu modal contained by locking page scroll, trapping focus, and allowing Escape to close it while open.
   */
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const rootElement = document.documentElement;
    const hadOverflowHidden =
      rootElement.classList.contains("overflow-hidden");
    const openerButtonElement = openerButtonRef.current;

    rootElement.classList.add("overflow-hidden");
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsOpen(false);
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const panelElement = panelRef.current;
      if (!panelElement) {
        return;
      }

      const focusableElements = Array.from(
        panelElement.querySelectorAll<HTMLElement>(focusableElementSelector)
      );

      if (focusableElements.length === 0) {
        event.preventDefault();
        return;
      }

      const firstFocusableElement = focusableElements[0];
      const lastFocusableElement =
        focusableElements[focusableElements.length - 1];

      if (!panelElement.contains(document.activeElement)) {
        event.preventDefault();
        firstFocusableElement.focus();
        return;
      }

      if (event.shiftKey && document.activeElement === firstFocusableElement) {
        event.preventDefault();
        lastFocusableElement.focus();
        return;
      }

      if (!event.shiftKey && document.activeElement === lastFocusableElement) {
        event.preventDefault();
        firstFocusableElement.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);

      if (!hadOverflowHidden) {
        rootElement.classList.remove("overflow-hidden");
      }

      openerButtonElement?.focus();
    };
  }, [isOpen]);

  return (
    <div className="flex md:hidden">
      <button
        ref={openerButtonRef}
        type="button"
        aria-controls={mobileMenuPanelId}
        aria-expanded={isOpen}
        aria-label={openLabel}
        className="inline-flex h-11 w-11 items-center justify-center text-google-paper transition-colors hover:text-white focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-google-paper"
        onClick={handleOpenClick}
      >
        <svg width="24" height="24">
          <path
            d="M5 6h14M5 12h14M5 18h14"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </button>

      {isOpen &&
        createPortal(
          <div
            id={mobileMenuPanelId}
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={menuLabel}
            className="fixed inset-0 z-50 overflow-y-auto bg-google-ink px-6 pb-10 pt-4 text-google-paper"
          >
            <div className="mx-auto flex min-h-[calc(100dvh-4rem)] w-full max-w-[480px] flex-col">
              <div className="flex h-14 items-center justify-between border-b border-google-paper/12">
                <Link
                  href={homeHref}
                  aria-label="OU9999 home"
                  className="flex h-11 w-[72px] items-center justify-center overflow-hidden outline-none focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-google-paper"
                  onClick={handleCloseClick}
                >
                  <span
                    aria-hidden="true"
                    className="block h-full w-full bg-[url('/imgs/header/ou-symbol-negative-space-v1.webp')] bg-[length:116%_auto] bg-center bg-no-repeat grayscale brightness-110"
                  />
                </Link>
                <button
                  ref={closeButtonRef}
                  type="button"
                  aria-label={closeLabel}
                  className="inline-flex h-11 w-11 items-center justify-center fill-google-paper transition-colors hover:fill-white focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-google-paper"
                  onClick={handleCloseClick}
                >
                  <XIcon />
                </button>
              </div>

              <nav
                aria-label={menuLabel}
                className="mt-10 flex w-full flex-col items-center border-b border-google-paper/12 pb-10"
              >
                <p className="font-brand text-base font-normal leading-6 text-google-muted">
                  {menuLabel}
                </p>
                <div className="mt-6 flex flex-col items-center gap-4">
                  <MobileMenuLink
                    href={homeHref}
                    text={homeLabel}
                    onClick={handleCloseClick}
                  />
                  <MobileMenuLink
                    href={aboutHref}
                    text={aboutLabel}
                    onClick={handleCloseClick}
                  />
                  <MobileMenuLink
                    href={localeSwitchHref}
                    lang={targetLocale}
                    text={localeSwitchLabel}
                    onClick={handleCloseClick}
                  />
                </div>
              </nav>

              <section
                aria-labelledby="mobile-menu-tags-heading"
                className="flex w-full flex-col items-center pt-10"
              >
                <p
                  id="mobile-menu-tags-heading"
                  className="font-brand text-base font-normal leading-6 text-google-muted"
                >
                  {tagLabel}
                </p>
                <div className="mt-6 flex flex-col items-center gap-2">
                  {tags.map((tag) => (
                    <TagItem
                      key={"MOBILEMENUTAG" + tag.tag}
                      title={tag.tag}
                      count={tag.count}
                      locale={locale}
                      onClick={handleCloseClick}
                    />
                  ))}
                </div>
              </section>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};

export { PopoverButton };
