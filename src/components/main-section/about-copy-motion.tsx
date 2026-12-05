"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { editorialEase } from "@/constant/motion-preset";

interface AboutCopySegment {
  prefix: string;
  highlight: string;
  suffix: string;
}

interface AboutCopyMotionProps {
  statementLines: AboutCopySegment[];
  meaningLine1: string;
  meaningLine2: AboutCopySegment;
  underlines?: ReactNode[];
}

interface AboutCopyLineProps {
  children: ReactNode;
  testId: string;
}

interface AboutHighlightedTextProps {
  children: ReactNode;
  timing: AboutMotionTiming;
  testId: string;
  underline?: ReactNode;
}

interface AboutMotionTiming {
  delay: number;
  duration: number;
}

const underlineTimings: {
  statementUnderlines: AboutMotionTiming[];
  meaningUnderline: AboutMotionTiming;
} = {
  statementUnderlines: [
    { delay: 0.2, duration: 0.38 },
    { delay: 0.34, duration: 0.38 },
    { delay: 0.48, duration: 0.38 },
  ],
  meaningUnderline: { delay: 0.78, duration: 0.38 },
};

const aboutUnderlinePreset = {
  hidden: {
    clipPath: "inset(0% 100% 0% 0%)",
  },
  visible: ({ delay, duration }: AboutMotionTiming) => ({
    clipPath: "inset(0% 0% 0% 0%)",
    transition: {
      delay,
      duration,
      ease: editorialEase,
    },
  }),
};

const AboutCopyLine = ({ children, testId }: AboutCopyLineProps) => {
  return (
    <p
      className="min-w-0 break-keep [overflow-wrap:anywhere]"
      data-testid={testId}
    >
      {children}
    </p>
  );
};

const AboutHighlightedText = ({
  children,
  timing,
  testId,
  underline,
}: AboutHighlightedTextProps) => {
  return (
    <span className="relative inline-block">
      {children}
      {underline ?? <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-1px] left-0 h-[3px] w-full bg-google-paper/68 [mask-image:url('/imgs/about/about-brush-underline-v1.webp')] [mask-position:center] [mask-repeat:no-repeat] [mask-size:100%_100%] motion-reduce:![clip-path:inset(0%)] [-webkit-mask-image:url('/imgs/about/about-brush-underline-v1.webp')] [-webkit-mask-position:center] [-webkit-mask-repeat:no-repeat] [-webkit-mask-size:100%_100%]"
        custom={timing}
        data-testid={testId}
        initial="hidden"
        animate="visible"
        variants={aboutUnderlinePreset}
      />}
    </span>
  );
};

const AboutCopyMotion = ({
  statementLines,
  meaningLine1,
  meaningLine2,
  underlines,
}: AboutCopyMotionProps) => {
  return (
    <div
      className="font-sans text-lg font-normal leading-[34px] text-google-paper/92 md:text-2xl md:leading-10"
      data-testid="about-copy-motion"
    >
      <div>
        {statementLines.map((line, index) => (
          <AboutCopyLine
            key={line.highlight}
            testId={`about-copy-statement-${index + 1}`}
          >
            {line.prefix}
            <AboutHighlightedText
              timing={underlineTimings.statementUnderlines[index]}
              testId={`about-underline-statement-${index + 1}`}
              underline={underlines?.[index]}
            >
              {line.highlight}
            </AboutHighlightedText>
            {line.suffix}
          </AboutCopyLine>
        ))}
      </div>

      <div className="mt-10">
        <AboutCopyLine testId="about-copy-meaning-1">
          {meaningLine1}
        </AboutCopyLine>
        <AboutCopyLine testId="about-copy-meaning-2">
          {meaningLine2.prefix}
          <AboutHighlightedText
            timing={underlineTimings.meaningUnderline}
            testId="about-underline-meaning-2"
            underline={underlines?.[3]}
          >
            {meaningLine2.highlight}
          </AboutHighlightedText>
          {meaningLine2.suffix}
        </AboutCopyLine>
      </div>
    </div>
  );
};

export { AboutCopyMotion };
export type { AboutCopySegment };
