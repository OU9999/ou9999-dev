"use client";

import { createContext, useContext } from "react";

const MotionProgressContext = createContext<number>(1);
const useMotionStudyProgress = (): number => useContext(MotionProgressContext);

export { MotionProgressContext, useMotionStudyProgress };
