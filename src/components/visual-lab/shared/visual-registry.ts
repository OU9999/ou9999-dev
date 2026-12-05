"use client";

import { capillarySystem } from "@/components/visual-lab/directions/capillary";
import { chiselSystem } from "@/components/visual-lab/directions/chisel";
import { overprintSystem } from "@/components/visual-lab/directions/overprint";
import { silverpointSystem } from "@/components/visual-lab/directions/silverpoint";
import type { VisualSystem } from "@/components/visual-lab/shared/visual-types";

const visualSystems: VisualSystem[] = [capillarySystem, chiselSystem, overprintSystem, silverpointSystem];

export { visualSystems };
