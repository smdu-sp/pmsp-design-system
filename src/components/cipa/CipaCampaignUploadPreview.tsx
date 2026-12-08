"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Monitor, Smartphone } from "lucide-react";
import { formatDatePreview } from "@/utils/cipa/dateUtils";
import type { UploadedCampaignSlide } from "@/utils/cipa/types";

export interface CipaCampaignUploadPreviewProps {
  title: string;
  tag: string;
  date: string;
  description: string;
  slides: UploadedCampaignSlide[];
  previewSlideIndex: number;
  onSelectSlide: (index: number) => void;
}

export function CipaCampaignUploadPreview({
  title,
  tag,
  date,
  description,
  slides,
  previewSlideIndex,
  onSelectSlide,
}: CipaCampaignUploadPreviewProps) {
  const [previewDevice, setPreviewDevice] = React.useState<
    "desktop" | "mobile"
  >("desktop");

  const dateInfo = formatDatePreview(date);
  const currentPreviewSlide = slides[previewSlideIndex] ?? slides[0];
  const hasMultipleSlides = slides.length > 1;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-cipa/30 bg-cipa/5 px-4 py-3 text-xs text-gray-700">
        <span>
          Confira abaixo como o pop-up da campanha ficará para os usuários. Se
          precisar ajustar algo, clique em <strong>Voltar e corrigir</strong>.
        </span>

        {/* Seletor Desktop (16:9) vs Celular (9:16) */}
        <div
          role="tablist"
          aria-label="Alternar formato de visualização da prévia"
          className="inline-flex items-center gap-1 bg-white border border-gray-200 p-1 rounded-full shrink-0 self-start sm:self-center"
        >
          <button
            type="button"
            role="tab"
            aria-selected={previewDevice === "desktop"}
            onClick={() => setPreviewDevice("desktop")}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
              previewDevice === "desktop"
                ? "bg-cipa text-white"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Desktop (16:9)</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={previewDevice === "mobile"}
            onClick={() => setPreviewDevice("mobile")}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
              previewDevice === "mobile"
                ? "bg-cipa text-white"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Celular (9:16)</span>
          </button>
        </div>
      </div>

      {currentPreviewSlide && (
        <div className="rounded-2xl border border-gray-200 bg-[#fbfbfd] shadow-sm overflow-hidden flex flex-col">
          <div className="flex flex-col gap-1 px-5 py-3.5 bg-white border-b border-gray-100">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="text-xs font-bold text-cipa whitespace-nowrap">
                {dateInfo.formatted}
                {dateInfo.year && (
                  <span className="hidden sm:inline">
                    {" "}
                    ({dateInfo.label} de {dateInfo.year})
                  </span>
                )}
              </span>
              <span className="text-xs text-gray-300">•</span>
              <span className="text-xs text-gray-500 whitespace-nowrap">
                {tag}
              </span>
              {hasMultipleSlides && (
                <span className="text-[11px] font-bold bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full whitespace-nowrap">
                  {previewSlideIndex + 1} / {slides.length}
                </span>
              )}
            </div>
            <h3 className="text-base sm:text-lg font-bold text-gray-900 leading-snug">
              {title}
            </h3>
          </div>

          <div className="relative flex items-center justify-center p-4 sm:p-6 bg-[#fbfbfd]">
            {hasMultipleSlides && (
              <button
                type="button"
                onClick={() =>
                  onSelectSlide(
                    previewSlideIndex === 0
                      ? slides.length - 1
                      : previewSlideIndex - 1,
                  )
                }
                aria-label="Cartaz anterior na prévia"
                className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/95 hover:bg-white text-gray-900 border border-gray-200 shadow-md cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            )}

            <motion.div
              layout
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className={`relative rounded-2xl overflow-hidden bg-[#eaf6f6] shadow-sm flex items-center justify-center ${
                previewDevice === "mobile"
                  ? "w-[220px] aspect-[9/16]"
                  : "w-full max-w-xl aspect-video"
              }`}
            >
              <img
                src={currentPreviewSlide.previewUrl}
                alt=""
                aria-hidden="true"
                className="campaign-ambient-bg absolute inset-0 w-full h-full object-cover blur-xl opacity-35 scale-110 pointer-events-none"
              />
              <img
                src={currentPreviewSlide.previewUrl}
                alt={
                  currentPreviewSlide.accessibleText.trim() ||
                  `${title} — Cartaz ${previewSlideIndex + 1}`
                }
                className="relative z-10 w-full h-full object-contain"
              />
            </motion.div>

            {hasMultipleSlides && (
              <button
                type="button"
                onClick={() =>
                  onSelectSlide(
                    previewSlideIndex === slides.length - 1
                      ? 0
                      : previewSlideIndex + 1,
                  )
                }
                aria-label="Próximo cartaz na prévia"
                className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/95 hover:bg-white text-gray-900 border border-gray-200 shadow-md cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-5 py-3 bg-white border-t border-gray-100">
            <p className="text-xs text-gray-600 text-center sm:text-left">
              {currentPreviewSlide.caption.trim() ||
                `Cartaz ${previewSlideIndex + 1} de ${slides.length} — ${dateInfo.formatted}`}
            </p>

            {hasMultipleSlides && (
              <div className="flex items-center gap-2 shrink-0">
                {slides.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`Ir para cartaz ${idx + 1} na prévia`}
                    onClick={() => onSelectSlide(idx)}
                    className={`campaign-carousel-dot h-2.5 rounded-full transition-all cursor-pointer ${
                      idx === previewSlideIndex
                        ? "w-7 bg-cipa"
                        : "w-2.5 bg-gray-300 hover:bg-gray-400"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      <div className="rounded-xl border border-gray-200 bg-white px-4 py-3 flex flex-col gap-1">
        <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
          Descrição exibida na linha do tempo e no destaque
        </span>
        <p className="text-xs text-gray-700 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
