import { cn } from "@/utils/tailwind-util";
import Image from "next/image";

interface HomeBrushMarkProps {
  className?: string;
}

const HomeBrushMark = ({ className }: HomeBrushMarkProps) => {
  return (
    <div
      aria-hidden="true"
      className={cn("relative aspect-[4/1] w-full overflow-visible", className)}
      data-testid="home-brush-mark"
    >
      <Image
        alt=""
        src="/imgs/header/home-brush-hard-chalk-steel-v1.png"
        fill
        className="object-contain grayscale brightness-110"
        sizes="(min-width: 1024px) 520px, (min-width: 768px) 440px, 272px"
        preload
      />
    </div>
  );
};

export { HomeBrushMark };
