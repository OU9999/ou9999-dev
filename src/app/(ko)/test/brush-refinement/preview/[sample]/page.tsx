import { notFound } from "next/navigation";
import { Header } from "@/components/nav/site-header";
import { Footer } from "@/components/nav/site-footer";
import { HomePageContent } from "@/components/main-section/home-page-content";
import { HomeBrushMark } from "@/components/content-header/home-brush-mark";
import { ContentHeaderMotionBrush } from "@/components/content-header/content-header-motion";
import { AboutMe } from "@/components/main-section/about-me";
import { PostPageContent } from "@/components/main-section/post-page-content";
import { getPostFromParamsBySlug } from "@/utils/post-util";
import { defaultLocale } from "@/i18n/config";
import { brushSamples, getBrushPreviewPath } from "@/components/brush-refinement/brush-study-data";
import { BrushPreview } from "@/components/brush-refinement/brush-preview";
import { HomeBrushSlot, AboutBrushSlot, UnderlineBrushSlot, SelectionBrushSlot, HeaderFrameSlot } from "@/components/brush-refinement/brush-slots";
import { ReadingProgress } from "@/components/brush-refinement/reading-progress";

interface SamplePageProps { params: Promise<{ sample: string }>; }
export const generateStaticParams = () => brushSamples.map((sample) => ({ sample: sample.id }));

const SamplePage = async ({ params }: SamplePageProps) => {
  const { sample } = await params;
  const config = brushSamples.find((item) => item.id === sample);
  if (!config) notFound();
  const { variant, view } = config;
  const refined = variant !== "current";
  const post = getPostFromParamsBySlug({ title: "courage" }, defaultLocale);
  if (!post) notFound();

  return <BrushPreview variant={variant} view={view}>
    <Header locale={defaultLocale} homeHrefOverride={getBrushPreviewPath(variant, "home")} aboutHrefOverride={getBrushPreviewPath(variant, "about")} activePage={view} selectionBrush={refined ? <SelectionBrushSlot variant={variant} /> : undefined} headerFrame={refined ? <HeaderFrameSlot variant={variant} /> : undefined} />
    <div className="relative z-10">
      {view === "home" && <HomePageContent locale={defaultLocale} homeBrush={refined
        ? <HomeBrushSlot variant={variant} />
        : <ContentHeaderMotionBrush className="w-full"><HomeBrushMark /></ContentHeaderMotionBrush>
      } />}
      {view === "about" && <AboutMe locale={defaultLocale} aboutBrush={refined ? <AboutBrushSlot variant={variant} /> : undefined} aboutUnderlines={refined ? [0, 1, 2, 3].map((index) => <UnderlineBrushSlot key={index} variant={variant} index={index} />) : undefined} />}
      {view === "reading" && <PostPageContent post={post} locale={defaultLocale} />}
    </div>
    <Footer />
    {view === "reading" && refined && <ReadingProgress variant={variant} />}
  </BrushPreview>;
};

export default SamplePage;
