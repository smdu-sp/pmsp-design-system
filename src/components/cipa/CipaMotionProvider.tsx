"use client";

import * as React from "react";
import { MotionConfig } from "framer-motion";

export interface CipaMotionProviderProps {
  children: React.ReactNode;
}

export function CipaMotionProvider({ children }: CipaMotionProviderProps) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
