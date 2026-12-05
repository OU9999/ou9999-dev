import Link from "next/link";
import {
  defaultLocale,
  getLocalizedPath,
  type AppLocale,
} from "@/i18n/config";
import { cn } from "@/utils/tailwind-util";

interface TagProps {
  tag: string;
  variant?: "ink" | "paper";
  locale?: AppLocale;
  uppercase?: boolean;
}

const Tag = ({
  tag,
  variant = "paper",
  locale = defaultLocale,
  uppercase = true,
}: TagProps) => {
  const tagHref = getLocalizedPath(locale, `/tags/${encodeURIComponent(tag)}`);

  return (
    <Link
      href={tagHref}
      className={cn(
        "inline font-brand text-base leading-6 decoration-google-paper/32 underline-offset-4 transition-colors hover:underline focus-visible:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-google-paper",
        uppercase && "uppercase",
        variant === "ink" &&
          "text-mineral-ink decoration-mineral-ink/40 hover:text-mineral-ink hover:decoration-mineral-ink",
        variant === "paper" &&
          "text-google-muted hover:text-white hover:decoration-google-paper/72"
      )}
    >
      {tag}
    </Link>
  );
};

export { Tag };
