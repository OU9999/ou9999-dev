import Link from "next/link";
import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { MailIcon } from "../svg/mail-icon";
import { GithubIcon } from "../svg/github-icon";
import { OwlIcon } from "../svg/owl-icon";
import { defaultLocale, type AppLocale } from "@/i18n/config";
import { AboutBrushLayer } from "./about-brush-layer";
import { AboutCopyMotion, type AboutCopySegment } from "./about-copy-motion";

interface IconBoxProps {
  link: string;
  icon: ReactNode;
  ariaLabel?: string;
  subText?: string;
}

const IconBox = ({ ariaLabel, link, icon, subText }: IconBoxProps) => {
  return (
    <Link
      href={link}
      aria-label={ariaLabel}
      className="group inline-flex min-h-11 min-w-11 items-center justify-center space-x-1 rounded-sm p-2 transition-colors hover:bg-google-paper/8 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-google-paper"
    >
      <div className="h-5 w-5 fill-google-paper transition-colors group-hover:fill-white">
        {icon}
      </div>
      {subText && <p className="relative top-[-2px] text-xs">{subText}</p>}
    </Link>
  );
};

interface AboutMeProps {
  locale?: AppLocale;
  aboutBrush?: ReactNode;
  aboutUnderlines?: ReactNode[];
}

const AboutMe = async ({ locale = defaultLocale, aboutBrush, aboutUnderlines }: AboutMeProps) => {
  const t = await getTranslations({ locale, namespace: "AboutPage" });
  const statementLines: AboutCopySegment[] = [
    {
      prefix: t("statement.line1.prefix"),
      highlight: t("statement.line1.highlight"),
      suffix: t("statement.line1.suffix"),
    },
    {
      prefix: t("statement.line2.prefix"),
      highlight: t("statement.line2.highlight"),
      suffix: t("statement.line2.suffix"),
    },
    {
      prefix: t("statement.line3.prefix"),
      highlight: t("statement.line3.highlight"),
      suffix: t("statement.line3.suffix"),
    },
  ];
  const meaningLine2: AboutCopySegment = {
    prefix: t("meaning.line2.prefix"),
    highlight: t("meaning.line2.highlight"),
    suffix: t("meaning.line2.suffix"),
  };

  return (
    <section className="w-full px-6 pb-16 pt-16 text-google-paper md:pb-24 md:pt-24">
      <div className="mx-auto w-full max-w-[1080px]">
        <div className="grid min-w-0 w-full grid-cols-1 gap-8 md:gap-10 lg:grid-cols-[240px_minmax(0,540px)] lg:gap-16">
          <div className="flex min-w-0 flex-col items-start">
            <h1 className="font-brand text-base uppercase leading-6 tracking-[0.22em] text-google-paper">
              About
            </h1>
            {aboutBrush ?? <AboutBrushLayer />}
            <p className="mt-5 font-brand text-base leading-6 tracking-[0.08em] text-google-muted">
              Only Clear Later
            </p>
          </div>

          <div className="min-w-0 w-full max-w-[540px]">
            <AboutCopyMotion
              statementLines={statementLines}
              meaningLine1={t("meaning.line1")}
              meaningLine2={meaningLine2}
              underlines={aboutUnderlines}
            />

            <div data-testid="about-profile">
              <p className="mt-14 font-sans text-sm leading-[22px] tracking-normal text-google-muted md:text-base">
                {t("profile")}
              </p>
              <div className="mt-6 flex items-center gap-5">
                <IconBox
                  ariaLabel="GitHub"
                  icon={<GithubIcon />}
                  link="https://github.com/OU9999"
                />
                <IconBox
                  ariaLabel="OU Playground"
                  icon={<OwlIcon />}
                  link="https://ou-playground.com/"
                />
                <IconBox
                  ariaLabel="Email"
                  icon={<MailIcon />}
                  link="mailto:omh232323@gmail.com"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { AboutMe };
