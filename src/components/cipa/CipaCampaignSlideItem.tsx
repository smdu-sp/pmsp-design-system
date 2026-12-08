"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUp,
  FileText,
  Loader2,
  RefreshCw,
  Trash2,
} from "lucide-react";
import type { OcrExtractionOptions } from "@/utils/cipa/ocrCartaz";
import type { UploadedCampaignSlide } from "@/utils/cipa/types";

export interface CipaCampaignSlideItemProps {
  slide: UploadedCampaignSlide;
  index: number;
  totalSlides: number;
  onFieldChange: (
    id: string,
    field: "caption" | "accessibleText",
    value: string,
  ) => void;
  onMove: (index: number, direction: -1 | 1) => void;
  onRemove: (id: string) => void;
  onReprocessOcr: (
    id: string,
    file: File,
    options?: OcrExtractionOptions,
  ) => void;
}

export function CipaCampaignSlideItem({
  slide,
  index,
  totalSlides,
  onFieldChange,
  onMove,
  onRemove,
  onReprocessOcr,
}: CipaCampaignSlideItemProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-3.5 shadow-sm"
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <div className="relative w-full sm:w-24 h-24 rounded-lg overflow-hidden bg-[#f5f5f7] border border-gray-200 shrink-0">
          <img
            src={slide.previewUrl}
            alt={`Prévia do cartaz ${index + 1}`}
            className="w-full h-full object-contain"
          />
          <span className="absolute top-1 left-1 text-[10px] font-bold bg-cipa text-white px-1.5 py-0.5 rounded-full">
            {index === 0 ? "Capa" : `#${index + 1}`}
          </span>
        </div>

        <div className="flex-1 w-full flex flex-col gap-2 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-bold text-gray-800 truncate max-w-xs">
              {slide.file.name}
            </p>

            <div className="flex flex-wrap items-center gap-1.5" role="status">
              {slide.ocrStatus === "processing" && (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-cipa/10 text-cipa px-2.5 py-0.5 rounded-full">
                  <Loader2 className="w-3 h-3 animate-spin" aria-hidden="true" />
                  Lendo texto ({slide.ocrProgress}%)
                </span>
              )}
              {slide.ocrStatus === "done" && (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-green-50 text-cipa px-2.5 py-0.5 rounded-full">
                  <FileText className="w-3 h-3" aria-hidden="true" />
                  Texto extraído via OCR
                </span>
              )}
              {slide.ocrStatus === "error" && (
                <span className="text-[11px] font-semibold bg-red-50 text-red-700 px-2.5 py-0.5 rounded-full">
                  Não foi possível ler o texto
                </span>
              )}
              <button
                type="button"
                onClick={() => onReprocessOcr(slide.id, slide.file)}
                disabled={slide.ocrStatus === "processing"}
                title="Reprocessar leitura OCR da imagem"
                aria-label={`Reprocessar OCR do cartaz ${index + 1}`}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 px-2 py-0.5 rounded-full disabled:opacity-40 cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" aria-hidden="true" />
                <span>Reprocessar</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  onReprocessOcr(slide.id, slide.file, { inverted: true })
                }
                disabled={slide.ocrStatus === "processing"}
                title="Reprocessar invertendo cores (melhor para texto branco em fundo escuro)"
                aria-label={`Reprocessar OCR em modo texto claro do cartaz ${index + 1}`}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 px-2 py-0.5 rounded-full disabled:opacity-40 cursor-pointer"
              >
                <span>Texto claro</span>
              </button>
            </div>
          </div>

          <input
            type="text"
            value={slide.caption}
            onChange={(e) => onFieldChange(slide.id, "caption", e.target.value)}
            placeholder={`Legenda opcional do cartaz ${index + 1}`}
            aria-label={`Legenda do cartaz ${index + 1}`}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs text-gray-900 focus:border-cipa focus:outline-none focus:ring-2 focus:ring-cipa/30"
          />
        </div>

        <div className="flex items-center gap-1 self-end sm:self-center shrink-0">
          <button
            type="button"
            onClick={() => onMove(index, -1)}
            disabled={index === 0}
            aria-label={`Mover cartaz ${index + 1} para cima`}
            className="p-1.5 rounded-lg border border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-700 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onMove(index, 1)}
            disabled={index === totalSlides - 1}
            aria-label={`Mover cartaz ${index + 1} para baixo`}
            className="p-1.5 rounded-lg border border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-700 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onRemove(slide.id)}
            aria-label={`Remover cartaz ${index + 1}`}
            className="p-1.5 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <label
          htmlFor={`accessible-text-${slide.id}`}
          className="text-[11px] font-bold text-gray-700"
        >
          Texto alternativo / Transcrição para acessibilidade (leitores de tela)
        </label>
        <textarea
          id={`accessible-text-${slide.id}`}
          rows={3}
          value={slide.accessibleText}
          onChange={(e) =>
            onFieldChange(slide.id, "accessibleText", e.target.value)
          }
          placeholder={
            slide.ocrStatus === "processing"
              ? "Extraindo texto do cartaz automaticamente..."
              : "Revise o texto extraído pelo OCR ou descreva o conteúdo do cartaz para pessoas com deficiência visual..."
          }
          className="w-full rounded-lg border border-gray-300 bg-[#fbfbfd] px-3 py-2 text-xs text-gray-800 focus:border-cipa focus:outline-none focus:ring-2 focus:ring-cipa/30 resize-y"
        />
      </div>
    </motion.div>
  );
}
