import { notFound } from "next/navigation";
import { visualSlugs } from "@/components/visual-lab/shared/visual-slugs";
import { VisualStage } from "@/components/visual-lab/visual-stage";

interface DirectionPageProps { params: Promise<{ direction: string }>; }

export const generateStaticParams = () => visualSlugs.map((direction) => ({ direction }));

const DirectionPage = async ({ params }: DirectionPageProps) => {
  const { direction } = await params;
  if (!visualSlugs.includes(direction)) notFound();
  return <VisualStage slug={direction} />;
};

export default DirectionPage;
