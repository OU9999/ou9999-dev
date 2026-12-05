"use client";

import type { ComponentPropsWithoutRef } from "react";
import { motion } from "motion/react";
import {
  textRevealContainerPreset,
  textRevealWordPreset,
} from "@/constant/motion-preset";
import { cn } from "@/utils/tailwind-util";

interface HighlightQuoteProps extends ComponentPropsWithoutRef<"blockquote"> {
  attribution?: string;
  text: string;
}

const HighlightQuote = ({
  attribution,
  className,
  text,
  ...props
}: HighlightQuoteProps) => {
  const tokens = ["“", ...(text.match(/\S+\s*/g) ?? []), "”"];

  return (
    <figure className="not-prose relative left-1/2 my-16 w-[min(832px,calc(100vw-48px))] -translate-x-1/2 text-center md:my-24">
      <blockquote
        {...props}
        className={cn(
          className,
          "m-0 border-0 p-0 text-center font-sans text-[34px] font-normal leading-[46px] tracking-normal text-google-paper md:text-[44px] md:leading-[60px] lg:text-[48px] lg:leading-[65px]"
        )}
      >
        <span className="sr-only">{`“${text}”`}</span>
        <motion.span
          aria-hidden="true"
          variants={textRevealContainerPreset}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
        >
          {tokens.map((token, index) => {
            return (
              <motion.span
                key={`${token}-${index}`}
                className={cn(
                  "max-md:!opacity-100 motion-reduce:!opacity-100",
                  index === 0 && "-ml-[0.2em] md:-ml-[0.25em]"
                )}
                variants={textRevealWordPreset}
              >
                {token}
              </motion.span>
            );
          })}
        </motion.span>
      </blockquote>
      {attribution && (
        <figcaption className="mt-6 text-center font-sans text-sm font-normal leading-[22px] text-google-muted md:mt-8">
          {attribution}
        </figcaption>
      )}
    </figure>
  );
};

export { HighlightQuote };
