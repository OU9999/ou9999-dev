import {
  Black_Han_Sans,
  Gowun_Batang,
  IBM_Plex_Sans_KR,
  Nanum_Pen_Script,
} from "next/font/google";
import { cn } from "@/utils/tailwind-util";

const visualGowun = Gowun_Batang({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-visual-gowun",
});

const visualBlack = Black_Han_Sans({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-visual-black",
});

const visualPlex = IBM_Plex_Sans_KR({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-visual-plex",
});

const visualPen = Nanum_Pen_Script({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-visual-pen",
});

const visualFontVariables = cn(
  visualGowun.variable,
  visualBlack.variable,
  visualPlex.variable,
  visualPen.variable
);

export { visualFontVariables };
