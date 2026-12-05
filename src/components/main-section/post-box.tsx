import Link from "next/link";
import { Tag } from "../common/tag-link";
import { hoverMineralTextGradient } from "../common/styles";
import { formatDateToString } from "@/utils/date-util";
import { cn } from "@/utils/tailwind-util";
import { ImageWithPlaceholderHeader } from "../content-header/image-with-placeholder-header";
import {
  defaultLocale,
  getLocalizedPath,
  type AppLocale,
} from "@/i18n/config";

interface PostBoxProps {
  title: string;
  tags: string[];
  description: string;
  date: string;
  thumbnail: string;
  slug: string;
  locale?: AppLocale;
}

const PostBox = ({
  title,
  tags,
  description,
  date,
  thumbnail,
  slug,
  locale = defaultLocale,
}: PostBoxProps) => {
  const postHref = getLocalizedPath(locale, `/p/${slug}`);

  return (
    <article className="flex w-full flex-col">
      <Link
        href={postHref}
        className="relative block aspect-[16/9] w-full overflow-hidden rounded-[2px] border border-google-paper/12 bg-mineral-frame transition-colors duration-200 hover:border-google-paper/24"
      >
        <ImageWithPlaceholderHeader alt={title} img={thumbnail} />
      </Link>
      <h3
        className="mt-5 w-full break-keep font-sans text-[24px] font-normal leading-[34px] text-google-paper [overflow-wrap:anywhere] md:text-[26px] md:leading-[36px]"
      >
        <Link href={postHref} className={cn("block", hoverMineralTextGradient)}>
          {title}
        </Link>
      </h3>
      <div className="mt-3 w-full font-sans text-sm leading-[22px] text-google-muted">
        <p>{formatDateToString(date, locale)}</p>
      </div>
      <div className="mt-2 w-full font-sans text-sm leading-[22px] text-google-paper/72">
        <p>{description}</p>
      </div>
      <div className="mt-3 flex w-full flex-wrap gap-x-3 gap-y-2">
        {tags.map((tag) => (
          <Tag
            key={tag}
            tag={tag}
            locale={locale}
            variant="paper"
          />
        ))}
      </div>
    </article>
  );
};

export { PostBox };
