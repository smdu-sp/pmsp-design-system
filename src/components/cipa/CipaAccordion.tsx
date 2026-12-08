"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/utils/cn";
import type { CipaFaqItem } from "@/utils/cipa/types";

export interface CipaAccordionProps
  extends React.HTMLAttributes<HTMLDivElement> {
  items: CipaFaqItem[];
  defaultOpenId?: number | string | null;
}

export function CipaAccordion({
  items,
  defaultOpenId,
  className,
  ...props
}: CipaAccordionProps) {
  const [openId, setOpenId] = React.useState<number | string | null>(
    defaultOpenId !== undefined ? defaultOpenId : (items[0]?.id ?? null),
  );

  return (
    <div className={cn("flex flex-col gap-2.5", className)} {...props}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              aria-controls={`cipa-accordion-panel-${item.id}`}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-gray-900 hover:bg-gray-50/80 transition-colors cursor-pointer"
            >
              <span>{item.question}</span>
              <ChevronDown
                className={`w-4 h-4 text-cipa shrink-0 transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`cipa-accordion-panel-${item.id}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-4 pt-1 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-100">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
