"use client";

import * as React from "react";
import { ImageIcon } from "lucide-react";
import type { CampaignSlide } from "@/utils/cipa/types";

export interface CipaResponsiveCampaignArtProps {
  slide: CampaignSlide;
  campaignTitle: string;
  dateBadge: string;
  inModal?: boolean;
}

/**
 * Renderiza o cartaz da campanha mantendo o container sempre em:
 * - Mobile (< 768px): 9:16
 * - Desktop (>= 768px): 16:9
 * Usa `object-contain` com fundo suavemente desfocado para preservar 100% da leitura dos cartazes.
 */
export function CipaResponsiveCampaignArt({
  slide,
  campaignTitle,
  dateBadge,
  inModal = false,
}: CipaResponsiveCampaignArtProps) {
  const [desktopError, setDesktopError] = React.useState(false);
  const [mobileError, setMobileError] = React.useState(false);

  const mobileSrc = slide.mobileSrc || slide.desktopSrc;
  const accessibleAlt =
    slide.accessibleText?.trim() ||
    (slide.caption ? `${campaignTitle} — ${slide.caption}` : campaignTitle);

  React.useEffect(() => {
    setDesktopError(false);
    setMobileError(false);
  }, [slide.desktopSrc, slide.mobileSrc]);

  const sizeClasses = inModal
    ? "w-[min(100%,calc((82vh_-_11rem)*9/16))] md:w-[min(100%,calc((82vh_-_11rem)*16/9))] aspect-[9/16] md:aspect-video rounded-2xl shadow-md"
    : "w-full max-w-[260px] md:max-w-none mx-auto aspect-[9/16] md:aspect-video rounded-xl";

  return (
    <div
      className={`relative overflow-hidden bg-[#eaf6f6] select-none ${sizeClasses}`}
    >
      {/* Visualização Desktop (16:9) */}
      <div className="hidden md:flex relative w-full h-full items-center justify-center">
        {!slide.desktopSrc || desktopError ? (
          <div className="w-full h-full flex flex-col items-center justify-center text-center border-2 border-dashed border-gray-300 bg-[#f5f5f7] p-6 gap-2">
            <ImageIcon
              className={
                inModal ? "w-11 h-11 text-gray-400" : "w-7 h-7 text-gray-400"
              }
              aria-hidden="true"
            />
            <span className="text-[11px] uppercase font-bold tracking-wider text-cipa">
              {dateBadge}
            </span>
            <p
              className={`font-bold text-gray-800 ${
                inModal ? "text-base" : "text-xs line-clamp-1"
              }`}
            >
              {slide.caption || campaignTitle}
            </p>
          </div>
        ) : (
          <>
            <img
              src={slide.desktopSrc}
              alt=""
              aria-hidden="true"
              draggable={false}
              loading={inModal ? "eager" : "lazy"}
              decoding="async"
              className="campaign-ambient-bg absolute inset-0 w-full h-full object-cover blur-xl opacity-35 scale-110 pointer-events-none"
            />
            <img
              src={slide.desktopSrc}
              alt={accessibleAlt}
              draggable={false}
              loading={inModal ? "eager" : "lazy"}
              decoding="async"
              onError={() => setDesktopError(true)}
              className="relative z-10 w-full h-full object-contain"
            />
          </>
        )}
      </div>

      {/* Visualização Mobile (9:16) */}
      <div className="flex md:hidden relative w-full h-full items-center justify-center">
        {!mobileSrc || mobileError ? (
          <div className="w-full h-full flex flex-col items-center justify-center text-center border-2 border-dashed border-gray-300 bg-[#f5f5f7] p-5 gap-2.5">
            <ImageIcon
              className={
                inModal ? "w-10 h-10 text-gray-400" : "w-7 h-7 text-gray-400"
              }
              aria-hidden="true"
            />
            <span className="text-[11px] uppercase font-bold tracking-wider text-cipa">
              {dateBadge}
            </span>
            <p
              className={`font-bold text-gray-800 ${
                inModal ? "text-sm" : "text-xs line-clamp-2"
              }`}
            >
              {slide.caption || campaignTitle}
            </p>
          </div>
        ) : (
          <>
            <img
              src={mobileSrc}
              alt=""
              aria-hidden="true"
              draggable={false}
              loading={inModal ? "eager" : "lazy"}
              decoding="async"
              className="campaign-ambient-bg absolute inset-0 w-full h-full object-cover blur-xl opacity-35 scale-110 pointer-events-none"
            />
            <img
              src={mobileSrc}
              alt={accessibleAlt}
              draggable={false}
              loading={inModal ? "eager" : "lazy"}
              decoding="async"
              onError={() => setMobileError(true)}
              className="relative z-10 w-full h-full object-contain"
            />
          </>
        )}
      </div>
    </div>
  );
}
