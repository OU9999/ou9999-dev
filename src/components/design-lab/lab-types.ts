interface ConceptProps {
  reading: boolean;
  motionEnabled: boolean;
  replayKey: number;
  onRead: () => void;
  onHome: () => void;
}

interface LabPost {
  id: string;
  title: string;
  description: string;
  date: string;
  kind: string;
  image: string;
  url: string;
}

interface LabConcept {
  id: string;
  slug: string;
  title: string;
  english: string;
  description: string;
  gesture: string;
  question: string;
  tradeoff: string;
}

export type { ConceptProps, LabPost, LabConcept };
