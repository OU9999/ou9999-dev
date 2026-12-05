import { Tag } from "@/components/common/tag-link";
import type { ReactNode } from "react";
import { formatDateToString } from "@/utils/date-util";
import { cn } from "@/utils/tailwind-util";
import { defaultLocale, type AppLocale } from "@/i18n/config";
import {
  ContentHeaderMotionImage,
  ContentHeaderMotionItem,
  ContentHeaderMotionRoot,
  ContentHeaderMotionText,
  ContentHeaderMotionTitle,
} from "./content-header-motion";
import { RakedHomeBrush } from "./raked-home-brush";
import { ImageWithPlaceholderHeader } from "./image-with-placeholder-header";

interface ContentHeaderProps {
  title: string;
  text: string;
  img?: string;
  tags?: string[];
  date?: string;
  main?: boolean;
  brandBrush?: boolean;
  locale?: AppLocale;
  brandBrushMark?: ReactNode;
}

const ContentHeader = ({
  title,
  text,
  img,
  tags,
  date,
  main,
  brandBrush,
  locale = defaultLocale,
  brandBrushMark,
}: ContentHeaderProps) => {
  if (!main) {
    return (
      <ContentHeaderMotionRoot className="w-full bg-transparent pb-0 pt-10 text-google-paper md:pt-14">
        <div className="w-full">
          <ContentHeaderMotionText className="w-full text-left">
            {tags && (
              <ContentHeaderMotionItem className="flex flex-wrap items-center justify-start gap-x-4 gap-y-2 font-brand text-base leading-6 text-google-muted">
                {tags.map((tag) => (
                  <Tag
                    key={"POST_TAG" + tag}
                    locale={locale}
                    tag={tag}
                    uppercase={false}
                    variant="paper"
                  />
                ))}
              </ContentHeaderMotionItem>
            )}
            <ContentHeaderMotionTitle
              className={cn(
                "w-full max-w-[900px] break-keep font-sans text-[32px] font-normal leading-[42px] [overflow-wrap:anywhere] md:text-[40px] md:leading-[52px] lg:text-[44px] lg:leading-[56px]",
                tags ? "mt-5 md:mt-4" : "mt-0"
              )}
            >
              {title}
            </ContentHeaderMotionTitle>
          </ContentHeaderMotionText>

          {img && (
            <ContentHeaderMotionImage className="relative mt-8 aspect-video w-full overflow-hidden rounded-[2px] border border-google-paper/12 bg-mineral-frame md:mt-10">
              <ImageWithPlaceholderHeader alt={title} img={img} preload />
            </ContentHeaderMotionImage>
          )}

          {date && (
            <ContentHeaderMotionItem className="mx-auto mt-5 flex w-full max-w-[624px] flex-col items-start justify-start gap-1 font-sans text-sm leading-[22px] text-google-muted md:mt-6 md:flex-row md:gap-2">
              <span>OU9999</span>
              <span className="hidden md:inline">·</span>
              <time dateTime={date}>{formatDateToString(date, locale)}</time>
            </ContentHeaderMotionItem>
          )}

          {text && (
            <ContentHeaderMotionItem className="mx-auto mt-8 max-w-[624px] text-left font-sans text-sm leading-[22px] text-google-muted md:mt-10">
              <p>{text}</p>
            </ContentHeaderMotionItem>
          )}
        </div>
      </ContentHeaderMotionRoot>
    );
  }

  if (!brandBrush) {
    return (
      <ContentHeaderMotionRoot className="w-full bg-transparent px-6 pb-8 pt-10 text-google-paper md:pb-12 md:pt-14">
        <div className="mx-auto w-full max-w-[1320px]">
          <ContentHeaderMotionText className="w-full text-left">
            <ContentHeaderMotionTitle className="w-full max-w-[900px] break-keep font-brand text-[36px] font-normal leading-[44px] [overflow-wrap:anywhere] md:text-[44px] md:leading-[54px] lg:text-[48px] lg:leading-[58px]">
              {title}
            </ContentHeaderMotionTitle>
            {text && (
              <ContentHeaderMotionItem className="mt-3 max-w-[624px] font-sans text-base leading-7 text-google-paper/72 md:mt-4 md:text-[17px] md:leading-[30px]">
                <p>{text}</p>
              </ContentHeaderMotionItem>
            )}
          </ContentHeaderMotionText>
        </div>
      </ContentHeaderMotionRoot>
    );
  }

  return (
    <ContentHeaderMotionRoot className="w-full bg-transparent px-6 pb-8 pt-10 text-google-paper md:pb-12 md:pt-14">
      <div className="mx-auto w-full max-w-[1320px]">
        <ContentHeaderMotionText className="w-full">
          <ContentHeaderMotionTitle className="w-full break-keep font-brand text-[48px] font-normal leading-[52px] [overflow-wrap:anywhere] text-google-paper md:text-[64px] md:leading-[70px] lg:text-[72px] lg:leading-[80px]">
            {title}
          </ContentHeaderMotionTitle>
          <ContentHeaderMotionItem className="mt-2 flex w-full min-w-0 flex-col gap-4 font-sans text-base leading-7 text-google-paper/72 md:flex-row md:items-center md:gap-6 md:text-lg md:leading-[30px]">
            <div className="min-w-0 max-w-[560px]">
              <p>{text}</p>
            </div>
            <div className="w-[min(100%,272px)] shrink-0 opacity-[0.8] md:w-[440px] lg:w-[520px]">
              {brandBrushMark ?? <RakedHomeBrush />}
            </div>
          </ContentHeaderMotionItem>
        </ContentHeaderMotionText>
      </div>
    </ContentHeaderMotionRoot>
  );
};

export { ContentHeader };
