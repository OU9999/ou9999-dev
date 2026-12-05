import { notFound } from "next/navigation";
import { Header } from "@/components/nav/site-header";
import { Footer } from "@/components/nav/site-footer";
import { HomePageContent } from "@/components/main-section/home-page-content";
import { AboutMe } from "@/components/main-section/about-me";
import { defaultLocale } from "@/i18n/config";
import { getAllPosts } from "@/utils/post-util";
import { getMotionPreviewPath, motionPreviewSamples } from "@/components/brush-motion-study/motion-data";
import { MotionNativePreview } from "@/components/brush-motion-study/motion-native-preview";
import { StudyHomeBrush, StudyAboutBrush } from "@/components/brush-motion-study/study-brush-slots";

interface MotionSamplePageProps { params: Promise<{ sample: string }>; }

export const generateStaticParams = () => motionPreviewSamples.map((sample) => ({ sample: sample.id }));

const MotionSamplePage = async ({ params }: MotionSamplePageProps) => {
  const { sample } = await params;
  const config = motionPreviewSamples.find((item) => item.id === sample);
  if (!config) notFound();
  const { mode, view } = config;

  return <MotionNativePreview mode={mode} view={view} expectedPostCount={view === "home" ? getAllPosts(defaultLocale).length : 0}>
    <Header locale={defaultLocale} homeHrefOverride={getMotionPreviewPath(mode, "home")} aboutHrefOverride={getMotionPreviewPath(mode, "about")} activePage={view} />
    <div className="relative z-10">{view === "home" ? <HomePageContent locale={defaultLocale} homeBrush={<StudyHomeBrush mode={mode} />} /> : <AboutMe locale={defaultLocale} aboutBrush={<StudyAboutBrush mode={mode} />} />}</div>
    <Footer />
  </MotionNativePreview>;
};

export default MotionSamplePage;
