"use client";

import { motion, useAnimationControls } from "motion/react";
import Image from "next/image";

const brushStrokeEase = [0.68, 0, 0.18, 1] as const;

const desktopBrushRevealPreset = {
  hidden: {
    clipPath: "inset(0% 0% 100% 0%)",
    y: -8,
  },
  visible: {
    clipPath: [
      "inset(0% 0% 100% 0%)",
      "inset(0% 0% 56% 0%)",
      "inset(0% 0% 9% 0%)",
      "inset(0% 0% 0% 0%)",
    ],
    y: [-8, -4, 1, 0],
    transition: {
      duration: 1.12,
      ease: brushStrokeEase,
      times: [0, 0.24, 0.78, 1],
    },
  },
};

const mobileBrushRevealPreset = {
  hidden: {
    clipPath: "inset(0% 100% 0% 0%)",
    x: -8,
  },
  visible: {
    clipPath: [
      "inset(0% 100% 0% 0%)",
      "inset(0% 56% 0% 0%)",
      "inset(0% 9% 0% 0%)",
      "inset(0% 0% 0% 0%)",
    ],
    x: [-8, -4, 1, 0],
    transition: {
      duration: 1.12,
      ease: brushStrokeEase,
      times: [0, 0.24, 0.78, 1],
    },
  },
};

const AboutBrushLayer = () => {
  const desktopControls = useAnimationControls();
  const mobileControls = useAnimationControls();

  const revealDesktopBrush = () => {
    desktopControls.set("hidden");
    void desktopControls.start("visible");
  };

  const revealMobileBrush = () => {
    mobileControls.set("hidden");
    void mobileControls.start("visible");
  };

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none mt-6 block w-full"
      data-testid="about-brush-reveal-layer"
    >
      <motion.div
        animate={desktopControls}
        className="relative hidden aspect-[620/911] w-[224px] motion-reduce:!transform-none motion-reduce:![clip-path:inset(0%)] lg:block"
        data-testid="about-brush-layer-desktop"
        initial={false}
        variants={desktopBrushRevealPreset}
      >
        <Image
          alt=""
          src="/imgs/about/about-brush-left.png"
          fill
          className="object-contain opacity-[0.72] grayscale brightness-110 [mask-image:linear-gradient(to_bottom,black_0%,black_82%,transparent_100%)] [mask-position:center] [mask-repeat:no-repeat] [mask-size:100%_100%] [-webkit-mask-image:linear-gradient(to_bottom,black_0%,black_82%,transparent_100%)] [-webkit-mask-position:center] [-webkit-mask-repeat:no-repeat] [-webkit-mask-size:100%_100%]"
          sizes="224px"
          preload
          onLoad={revealDesktopBrush}
        />
      </motion.div>
      <motion.div
        animate={mobileControls}
        className="relative block aspect-[4/1] w-[min(100%,272px)] motion-reduce:!transform-none motion-reduce:![clip-path:inset(0%)] lg:hidden"
        data-testid="about-brush-layer-mobile"
        initial={false}
        variants={mobileBrushRevealPreset}
      >
        <Image
          alt=""
          src="/imgs/header/home-brush-hard-chalk-steel-v1.png"
          fill
          className="object-contain opacity-[0.78] grayscale brightness-110"
          sizes="272px"
          preload
          onLoad={revealMobileBrush}
        />
      </motion.div>
    </div>
  );
};

export { AboutBrushLayer };
