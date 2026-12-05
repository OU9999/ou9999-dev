import type { ComponentType } from "react";

type VisualMode = "specimen" | "home" | "reading";

interface VisualGestureProps {
  motionEnabled: boolean;
  replayKey: number;
  active?: boolean;
  className?: string;
}

interface VisualFrameProps extends VisualGestureProps {
  kind: "panel" | "primary" | "secondary" | "tag" | "quote" | "code" | "rule";
}

interface VisualSystem {
  slug: string;
  name: string;
  english: string;
  description: string;
  material: string;
  fontLabel: string;
  fontClassName: string;
  surfaceClassName: string;
  textClassName: string;
  mutedClassName: string;
  headingClassName: string;
  panelClassName: string;
  buttonClassName: string;
  secondaryButtonClassName: string;
  tagClassName: string;
  ruleClassName: string;
  quoteClassName: string;
  codeClassName: string;
  Surface: ComponentType<VisualGestureProps>;
  Mark: ComponentType<VisualGestureProps>;
  Material: ComponentType<VisualGestureProps>;
  Frame?: ComponentType<VisualFrameProps>;
}

interface VisualBoardProps {
  system: VisualSystem;
  mode: VisualMode;
  motionEnabled: boolean;
  replayKey: number;
  onRead: () => void;
  onHome: () => void;
}

export type { VisualMode, VisualGestureProps, VisualFrameProps, VisualSystem, VisualBoardProps };
