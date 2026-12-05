"use client";

import { FirstStrokeConcept } from "@/components/design-lab/01-first-stroke";
import { QuietIndexConcept } from "@/components/design-lab/02-quiet-index";
import { MarginaliaConcept } from "@/components/design-lab/concepts/03-marginalia";
import { PalimpsestConcept } from "@/components/design-lab/concepts/04-palimpsest";
import { FieldNotesConcept } from "@/components/design-lab/05-field-notes";
import { ImprintConcept } from "@/components/design-lab/06-imprint";
import { CorrespondenceConcept } from "@/components/design-lab/07-correspondence";
import { NegativeSpaceConcept } from "@/components/design-lab/08-negative-space";
import type { ConceptProps } from "@/components/design-lab/lab-types";

interface LabRendererProps extends ConceptProps { slug: string; }

const LabRenderer = ({ slug, ...props }: LabRendererProps) => {
  switch (slug) {
    case "first-stroke": return <FirstStrokeConcept {...props} />;
    case "quiet-index": return <QuietIndexConcept {...props} />;
    case "marginalia": return <MarginaliaConcept {...props} />;
    case "palimpsest": return <PalimpsestConcept {...props} />;
    case "field-notes": return <FieldNotesConcept {...props} />;
    case "imprint": return <ImprintConcept {...props} />;
    case "correspondence": return <CorrespondenceConcept {...props} />;
    case "negative-space": return <NegativeSpaceConcept {...props} />;
    default: return <div className="grid min-h-screen place-content-center bg-google-ink px-8 text-center text-google-paper"><p className="font-brand text-5xl">In the studio.</p><p className="mt-5 text-sm text-google-muted">다음 시안을 준비하고 있습니다.</p></div>;
  }
};

export { LabRenderer };
