import { notFound } from "next/navigation";
import { labConcepts } from "@/components/design-lab/lab-data";
import { LabStage } from "@/components/design-lab/lab-stage";

interface ConceptPageProps { params: Promise<{ concept: string }>; }

export const generateStaticParams = () => labConcepts.map((item) => ({ concept: item.slug }));

const ConceptPage = async ({ params }: ConceptPageProps) => {
  const { concept } = await params;
  if (!labConcepts.some((item) => item.slug === concept)) notFound();
  return <LabStage slug={concept} />;
};

export default ConceptPage;
