"use client";

import * as React from "react";
import { motion, type HTMLMotionProps } from "framer-motion";

export interface CipaFadeInProps extends HTMLMotionProps<"div"> {
  delay?: number;
  y?: number;
}

export function CipaFadeIn({
  children,
  delay = 0,
  y = 10,
  className = "",
  ...rest
}: CipaFadeInProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export interface CipaStaggerGridProps {
  children: React.ReactNode;
  className?: string;
}

export function CipaStaggerGrid({
  children,
  className = "",
}: CipaStaggerGridProps) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.045,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export interface CipaStaggerItemProps {
  children: React.ReactNode;
  className?: string;
}

export function CipaStaggerItem({
  children,
  className = "",
}: CipaStaggerItemProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 12 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.26, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
