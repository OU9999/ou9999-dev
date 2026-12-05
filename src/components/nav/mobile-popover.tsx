import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { BackButton } from "@/components/nav/header/back-button";
import {
  defaultLocale,
  getLocalizedPath,
  type AppLocale,
} from "@/i18n/config";
import { getTagsFromPosts } from "@/utils/post-util";

interface LinkButtonProps {
  lang?: string;
  text: string;
  link: string;
}

const LinkButton = ({ lang, text, link }: LinkButtonProps) => {
  return (
    <Link
      href={link}
      lang={lang}
      className="inline-flex min-h-11 min-w-11 items-center justify-center font-brand text-[28px] font-normal leading-9 text-google-paper transition-colors hover:text-white focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-google-paper"
    >
      {text}
    </Link>
  );
};

interface TagItemProps {
  title: string;
  count: number;
  locale: AppLocale;
}

const TagItem = ({ title, count, locale }: TagItemProps) => {
  return (
    <Link
      href={getLocalizedPath(locale, `/tags/${encodeURIComponent(title)}`)}
      className="group inline-flex min-h-11 min-w-11 items-baseline gap-2 px-2 py-1 font-brand text-base leading-6 text-google-muted transition-colors hover:text-google-paper focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-google-paper"
    >
      <span className="text-base uppercase">{title}</span>
      <span className="text-sm text-google-muted transition-colors group-hover:text-google-paper">
        ({count})
      </span>
    </Link>
  );
};

interface MobilePopoverProps {
  locale: AppLocale;
}

const MobilePopover = async ({ locale }: MobilePopoverProps) => {
  const tagsCount = await getTagsFromPosts(locale);
  const t = await getTranslations({ locale, namespace: "Navigation" });
  const targetLocale = locale === defaultLocale ? "en" : defaultLocale;
  const localeSwitchLabel = locale === defaultLocale ? t("en") : t("ko");

  return (
    <main className="fixed inset-0 z-50 h-dvh w-full overflow-y-auto bg-google-ink px-6 pb-10 pt-4 text-google-paper">
      <div className="relative mx-auto flex min-h-[calc(100dvh-2rem)] w-full max-w-[480px] flex-col items-center justify-start">
        <BackButton label={t("closeMenu")} />
        <nav
          aria-label={t("menu")}
          className="mt-16 flex w-full flex-col items-center border-b border-google-paper/12 pb-10"
        >
          <p className="font-brand text-base font-normal leading-6 text-google-muted">
            {t("menu")}
          </p>
          <div className="mt-6 flex flex-col items-center gap-4">
            <LinkButton text={t("home")} link={getLocalizedPath(locale, "/")} />
            <LinkButton
              text={t("about")}
              link={getLocalizedPath(locale, "/about")}
            />
            <LinkButton
              lang="en"
              text={localeSwitchLabel}
              link={getLocalizedPath(targetLocale, "/popover")}
            />
          </div>
        </nav>
        <section
          aria-labelledby="mobile-popover-tags-heading"
          className="flex w-full flex-col items-center pt-10"
        >
          <p
            id="mobile-popover-tags-heading"
            className="font-brand text-base font-normal leading-6 text-google-muted"
          >
            {t("tag")}
          </p>
          <div className="mt-6 flex flex-col items-center gap-2">
            {tagsCount?.map((tag) => (
              <TagItem
                key={"POPOVERTAGITEM" + tag.tag}
                title={tag.tag}
                count={tag.count}
                locale={locale}
              />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};

export { MobilePopover };
