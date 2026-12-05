import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/utils/tailwind-util";

type BlockQuoteProps = ComponentPropsWithoutRef<"blockquote">;

const BlockQuote = ({ children, className, ...props }: BlockQuoteProps) => {
  return (
    <blockquote
      {...props}
      className={cn(
        "not-prose my-10 border-l border-google-paper/28 pl-4 font-sans text-base font-normal leading-7 text-google-paper/90 md:my-12 md:pl-5 md:text-[17px] md:leading-[30px] [&>p]:my-0 [&>p+p]:mt-4",
        className
      )}
    >
      {children}
    </blockquote>
  );
};

export { BlockQuote };
