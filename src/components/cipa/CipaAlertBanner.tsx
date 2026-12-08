"use client";

import * as React from "react";
import { ArrowRight, TriangleAlert } from "lucide-react";
import { cn } from "@/utils/cn";
import { CipaButton } from "./CipaButton";

export interface CipaAlertBannerProps
  extends React.HTMLAttributes<HTMLDivElement> {
  message?: string;
  buttonTitle?: string;
  href?: string;
  onButtonClick?: () => void;
}

export function CipaAlertBanner({
  message = "Sofreu ou presenciou assédio moral ou sexual? Você não está sozinho(a).",
  buttonTitle = "Canal de denúncia e Acolhimento",
  href = "/cipa/fale-conosco#acolhimento",
  onButtonClick,
  className,
  ...props
}: CipaAlertBannerProps) {
  const handleClick = () => {
    if (onButtonClick) {
      onButtonClick();
    } else if (typeof window !== "undefined" && href) {
      window.location.assign(href);
    }
  };

  return (
    <div
      role="region"
      aria-label="Aviso de acolhimento e denúncia"
      className={cn(
        "banner-alert flex flex-col sm:flex-row gap-2 sm:gap-4 items-center justify-center bg-cipa px-4 py-2.5 sm:py-2 text-center",
        className,
      )}
      {...props}
    >
      <span className="flex items-center justify-center gap-2 text-xs text-white font-bold">
        <TriangleAlert
          className="w-4 h-4 shrink-0 text-white"
          aria-hidden="true"
        />
        <span>{message}</span>
      </span>
      <CipaButton
        variant="inverse"
        className="text-xs sm:text-sm shrink-0 px-3 py-1"
        onClick={handleClick}
        title={buttonTitle}
        icon={<ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
      />
    </div>
  );
}
