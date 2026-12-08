"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Share2,
  X,
} from "lucide-react";
import type { CampaignItem } from "@/utils/cipa/types";
import { useModalAccessibility } from "@/utils/cipa/useModalAccessibility";
import { CipaResponsiveCampaignArt } from "./CipaResponsiveCampaignArt";

export interface CipaCampaignLightboxModalProps {
  campaign: CampaignItem | null;
  onClose: () => void;
}

export function CipaCampaignLightboxModal({
  campaign,
  onClose,
}: CipaCampaignLightboxModalProps) {
  const [currentSlide, setCurrentSlide] = React.useState(0);
  const [dragOffsetX, setDragOffsetX] = React.useState(0);
  const [isDragging, setIsDragging] = React.useState(false);

  const carouselViewportRef = React.useRef<HTMLDivElement | null>(null);
  const modalBoxRef = React.useRef<HTMLDivElement | null>(null);
  const dragStateRef = React.useRef<{
    pointerId: number | null;
    startX: number;
    startY: number;
    lastX: number;
    startTime: number;
    lockedAxis: "x" | "y" | null;
    captured: boolean;
  }>({
    pointerId: null,
    startX: 0,
    startY: 0,
    lastX: 0,
    startTime: 0,
    lockedAxis: null,
    captured: false,
  });

  React.useEffect(() => {
    setCurrentSlide(0);
    setDragOffsetX(0);
    setIsDragging(false);
  }, [campaign?.id]);

  const totalSlides = campaign?.images.length ?? 0;
  const hasMultipleSlides = totalSlides > 1;
  const activeSlide = campaign?.images[currentSlide] ?? campaign?.images[0];

  const prevSlide = React.useCallback(() => {
    if (!campaign || campaign.images.length <= 1) return;
    setCurrentSlide((prev) =>
      prev === 0 ? campaign.images.length - 1 : prev - 1,
    );
  }, [campaign]);

  const nextSlide = React.useCallback(() => {
    if (!campaign || campaign.images.length <= 1) return;
    setCurrentSlide((prev) =>
      prev === campaign.images.length - 1 ? 0 : prev + 1,
    );
  }, [campaign]);

  useModalAccessibility({
    isOpen: Boolean(campaign),
    containerRef: modalBoxRef,
    onClose,
    onArrowLeft: hasMultipleSlides ? prevSlide : undefined,
    onArrowRight: hasMultipleSlides ? nextSlide : undefined,
  });

  const handleShareCampaign = async () => {
    if (!campaign) return;
    try {
      const shareUrl = `${window.location.origin}/cipa/campanhas?campanha=${encodeURIComponent(
        campaign.id,
      )}`;
      await navigator.clipboard.writeText(shareUrl);
      toast.success("Link da campanha copiado!");
    } catch {
      toast.error("Não foi possível copiar o link.");
    }
  };

  const handlePointerDown = React.useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!hasMultipleSlides) return;
      if (!e.isPrimary) {
        dragStateRef.current.pointerId = null;
        dragStateRef.current.lockedAxis = null;
        dragStateRef.current.captured = false;
        setIsDragging(false);
        setDragOffsetX(0);
        return;
      }
      if (e.pointerType === "mouse" && e.button !== 0) return;

      dragStateRef.current = {
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        lastX: e.clientX,
        startTime: Date.now(),
        lockedAxis: null,
        captured: false,
      };
    },
    [hasMultipleSlides],
  );

  const handlePointerMove = React.useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const state = dragStateRef.current;
      if (!hasMultipleSlides || state.pointerId !== e.pointerId) return;

      const dx = e.clientX - state.startX;
      const dy = e.clientY - state.startY;
      state.lastX = e.clientX;

      if (state.lockedAxis === null) {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;

        if (Math.abs(dy) > Math.abs(dx) * 1.25) {
          state.lockedAxis = "y";
          state.pointerId = null;
          setIsDragging(false);
          setDragOffsetX(0);
          return;
        }

        state.lockedAxis = "x";
        setIsDragging(true);
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
          state.captured = true;
        } catch {
          // Ponteiro já liberado
        }
      }

      if (state.lockedAxis === "x") {
        const isPastStart = currentSlide === 0 && dx > 0;
        const isPastEnd = currentSlide === totalSlides - 1 && dx < 0;
        const dampedDx = isPastStart || isPastEnd ? dx * 0.28 : dx;
        setDragOffsetX(dampedDx);
      }
    },
    [hasMultipleSlides, currentSlide, totalSlides],
  );

  const handlePointerEnd = React.useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const state = dragStateRef.current;
      if (state.pointerId !== e.pointerId) return;

      if (state.captured) {
        try {
          e.currentTarget.releasePointerCapture(e.pointerId);
        } catch {
          // Ponteiro já liberado
        }
      }

      if (state.lockedAxis === "x" && hasMultipleSlides) {
        const endX = e.type === "pointercancel" ? state.lastX : e.clientX;
        const dx = endX - state.startX;
        const width = carouselViewportRef.current?.clientWidth || 320;
        const elapsed = Math.max(1, Date.now() - state.startTime);
        const velocity = Math.abs(dx) / elapsed;
        const distanceThreshold = Math.min(65, width * 0.16);
        const isQuickFlick =
          e.type === "pointerup" && velocity > 0.3 && Math.abs(dx) > 20;

        if (
          (dx < -distanceThreshold || (isQuickFlick && dx < 0)) &&
          currentSlide < totalSlides - 1
        ) {
          setCurrentSlide((prev) => prev + 1);
        } else if (
          (dx > distanceThreshold || (isQuickFlick && dx > 0)) &&
          currentSlide > 0
        ) {
          setCurrentSlide((prev) => prev - 1);
        }
      }

      dragStateRef.current.pointerId = null;
      dragStateRef.current.lockedAxis = null;
      dragStateRef.current.captured = false;
      setIsDragging(false);
      setDragOffsetX(0);
    },
    [hasMultipleSlides, currentSlide, totalSlides],
  );

  return (
    <AnimatePresence>
      {campaign && activeSlide && (
        <motion.div
          key="campaign-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Campanha em destaque: ${campaign.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="campaign-modal-backdrop fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/65 backdrop-blur-md"
        >
          <motion.div
            ref={modalBoxRef}
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="campaign-popup-box relative w-[92vw] sm:w-[86vw] min-w-[80vw] h-[85vh] min-h-[80vh] max-h-[92vh] bg-white rounded-3xl border border-gray-200 shadow-2xl flex flex-col justify-between overflow-hidden"
          >
            {/* Cabeçalho do Pop-up */}
            <div className="flex items-start sm:items-center justify-between gap-3 sm:gap-4 px-4 sm:px-7 py-3.5 sm:py-4 border-b border-gray-100 shrink-0">
              <div className="flex flex-col gap-1 min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="text-xs font-bold text-cipa whitespace-nowrap">
                    {campaign.dateFormatted}
                    <span className="hidden sm:inline">
                      {" "}
                      ({campaign.dateLabel} de {campaign.year})
                    </span>
                  </span>
                  <span className="hidden sm:inline text-xs text-gray-300">
                    •
                  </span>
                  <span className="text-xs text-gray-500 whitespace-nowrap">
                    {campaign.tag}
                  </span>
                  {hasMultipleSlides && (
                    <span className="text-[11px] font-bold bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full whitespace-nowrap">
                      {currentSlide + 1} / {totalSlides}
                    </span>
                  )}
                </div>
                <h2 className="text-sm sm:text-xl font-bold text-gray-900 line-clamp-2 sm:truncate leading-snug">
                  {campaign.title}
                </h2>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {!campaign.id.startsWith("temp-") && (
                  <button
                    type="button"
                    onClick={() => void handleShareCampaign()}
                    aria-label="Copiar link desta campanha"
                    title="Copiar link desta campanha"
                    className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 transition-colors cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="hidden md:inline">Copiar link</span>
                  </button>
                )}

                <a
                  href={activeSlide.desktopSrc}
                  download={`cipa-cartaz-${campaign.folderName}-${currentSlide + 1}`}
                  aria-label="Baixar cartaz atual"
                  title="Baixar cartaz atual"
                  className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden md:inline">Baixar cartaz</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fechar pop-up da campanha"
                  className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Palco Central do Carrossel */}
            <div className="relative flex-1 min-h-0 overflow-hidden bg-[#fbfbfd]">
              {hasMultipleSlides && (
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Cartaz anterior"
                  className="absolute left-1.5 sm:left-5 top-1/2 -translate-y-1/2 z-20 p-1.5 sm:p-3 rounded-full bg-white/95 hover:bg-white text-gray-900 border border-gray-200 shadow-md transition-transform hover:scale-105 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              )}

              <div
                ref={carouselViewportRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerEnd}
                onPointerCancel={handlePointerEnd}
                onDragStart={(e) => e.preventDefault()}
                style={{ touchAction: hasMultipleSlides ? "pinch-zoom" : "auto" }}
                className={`w-full h-full overflow-hidden select-none ${
                  hasMultipleSlides ? "cursor-grab active:cursor-grabbing" : ""
                }`}
              >
                <div
                  style={{
                    transform: `translate3d(calc(${-currentSlide * 100}% + ${dragOffsetX}px), 0, 0)`,
                    transition: isDragging
                      ? "none"
                      : "transform 300ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                  className="flex w-full h-full will-change-transform"
                >
                  {campaign.images.map((slide, idx) => (
                    <div
                      key={`${campaign.id}-${idx}`}
                      aria-hidden={idx !== currentSlide}
                      className="w-full h-full shrink-0 flex items-center justify-center px-3 sm:px-14 py-4"
                    >
                      <CipaResponsiveCampaignArt
                        slide={slide}
                        campaignTitle={campaign.title}
                        dateBadge={campaign.dateFormatted}
                        inModal
                      />
                    </div>
                  ))}
                </div>
              </div>

              {hasMultipleSlides && (
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Próximo cartaz"
                  className="absolute right-1.5 sm:right-5 top-1/2 -translate-y-1/2 z-20 p-1.5 sm:p-3 rounded-full bg-white/95 hover:bg-white text-gray-900 border border-gray-200 shadow-md transition-transform hover:scale-105 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              )}
            </div>

            {/* Rodapé do Pop-up e Indicadores do Carrossel */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-5 sm:px-7 py-3.5 border-t border-gray-100 shrink-0">
              <p className="text-xs text-gray-600 text-center sm:text-left line-clamp-2">
                {activeSlide.caption || campaign.description}
              </p>

              {hasMultipleSlides && (
                <div
                  className="flex items-center gap-2 shrink-0"
                  role="tablist"
                  aria-label="Páginas da campanha"
                >
                  {campaign.images.map((_, idx) => {
                    const isCurrent = idx === currentSlide;
                    return (
                      <button
                        key={idx}
                        type="button"
                        role="tab"
                        aria-selected={isCurrent}
                        aria-label={`Ir para cartaz ${idx + 1}`}
                        onClick={() => setCurrentSlide(idx)}
                        className={`campaign-carousel-dot h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                          isCurrent
                            ? "w-7 bg-cipa"
                            : "w-2.5 bg-gray-300 hover:bg-gray-400"
                        }`}
                      />
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
