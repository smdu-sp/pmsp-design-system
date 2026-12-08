"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Eye,
  ImagePlus,
  Loader2,
  Sparkles,
  Tag,
  X,
} from "lucide-react";
import { CIPA_SUGGESTED_TAGS } from "@/utils/cipa/constants";
import { getTodayIsoDate } from "@/utils/cipa/dateUtils";
import {
  extractTextFromPoster,
  summarizeCampaignFromSlides,
  terminateSharedOcrWorker,
  type OcrExtractionOptions,
} from "@/utils/cipa/ocrCartaz";
import { useModalAccessibility } from "@/utils/cipa/useModalAccessibility";
import type {
  CampaignUploadData,
  UploadedCampaignSlide,
} from "@/utils/cipa/types";
import { CipaCampaignSlideItem } from "./CipaCampaignSlideItem";
import { CipaCampaignUploadPreview } from "./CipaCampaignUploadPreview";

export interface CipaCampaignUploadModalProps {
  isOpen: boolean;
  initialFiles?: File[];
  /** Caminho opcional dos arquivos traineddata do Tesseract.js (ex.: "/tessdata") */
  ocrLangPath?: string;
  onClose: () => void;
  onSave: (data: CampaignUploadData) => Promise<void> | void;
}

const MAX_IMAGE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

export function CipaCampaignUploadModal({
  isOpen,
  initialFiles,
  ocrLangPath,
  onClose,
  onSave,
}: CipaCampaignUploadModalProps) {
  const [step, setStep] = React.useState<"form" | "preview">("form");
  const [previewSlideIndex, setPreviewSlideIndex] = React.useState(0);

  const [title, setTitle] = React.useState("");
  const [tag, setTag] = React.useState<string>(CIPA_SUGGESTED_TAGS[0]);
  const [date, setDate] = React.useState<string>(getTodayIsoDate());
  const [description, setDescription] = React.useState("");
  const [isDescriptionManual, setIsDescriptionManual] = React.useState(false);
  const [slides, setSlides] = React.useState<UploadedCampaignSlide[]>([]);
  const [isDraggingOver, setIsDraggingOver] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const modalBoxRef = React.useRef<HTMLDivElement>(null);
  const slidesRef = React.useRef<UploadedCampaignSlide[]>([]);

  slidesRef.current = slides;

  const runOcrForSlide = React.useCallback(
    async (slideId: string, file: File, options?: OcrExtractionOptions) => {
      setSlides((prev) =>
        prev.map((s) =>
          s.id === slideId
            ? { ...s, ocrStatus: "processing", ocrProgress: 0 }
            : s,
        ),
      );

      try {
        const result = await extractTextFromPoster(
          file,
          (progress) => {
            setSlides((prev) =>
              prev.map((s) =>
                s.id === slideId ? { ...s, ocrProgress: progress } : s,
              ),
            );
          },
          { ...options, langPath: options?.langPath ?? ocrLangPath },
        );

        setSlides((prev) =>
          prev.map((s) => {
            if (s.id !== slideId) return s;
            return {
              ...s,
              ocrStatus: "done",
              ocrProgress: 100,
              accessibleText: result.text || s.accessibleText,
              caption: s.caption.trim() ? s.caption : result.suggestedCaption,
            };
          }),
        );
      } catch {
        setSlides((prev) =>
          prev.map((s) =>
            s.id === slideId ? { ...s, ocrStatus: "error", ocrProgress: 0 } : s,
          ),
        );
      }
    },
    [ocrLangPath],
  );

  const appendFiles = React.useCallback(
    (fileList: FileList | File[] | undefined | null) => {
      if (!fileList) return;
      const allFiles = Array.from(fileList);
      const imageFiles = allFiles.filter((file) =>
        file.type.startsWith("image/"),
      );
      if (imageFiles.length === 0) {
        setError(
          "Selecione apenas arquivos de imagem válidos (PNG, JPG, WebP, etc.).",
        );
        return;
      }

      const oversized = imageFiles.filter(
        (file) => file.size > MAX_IMAGE_SIZE_BYTES,
      );
      const validFiles = imageFiles.filter(
        (file) => file.size <= MAX_IMAGE_SIZE_BYTES,
      );

      if (validFiles.length === 0) {
        setError(
          "As imagens selecionadas excedem o limite máximo de 10 MB por arquivo.",
        );
        return;
      }

      setError(
        oversized.length > 0
          ? `${oversized.length} arquivo(s) ignorado(s) por ultrapassar o limite de 10 MB.`
          : null,
      );

      const createdSlides: UploadedCampaignSlide[] = validFiles.map(
        (file, index) => ({
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}-${index}`,
          file,
          previewUrl: URL.createObjectURL(file),
          caption: "",
          accessibleText: "",
          ocrStatus: "processing",
          ocrProgress: 0,
        }),
      );

      setSlides((prev) => [...prev, ...createdSlides]);

      void (async () => {
        for (const slide of createdSlides) {
          await runOcrForSlide(slide.id, slide.file);
        }
      })();
    },
    [runOcrForSlide],
  );

  const resetModalState = React.useCallback(() => {
    setStep("form");
    setPreviewSlideIndex(0);
    setSlides([]);
    setTitle("");
    setTag(CIPA_SUGGESTED_TAGS[0]);
    setDate(getTodayIsoDate());
    setDescription("");
    setIsDescriptionManual(false);
    setError(null);
  }, []);

  React.useEffect(() => {
    if (isDescriptionManual) return;
    const extractedTexts = slides
      .map((s) => s.accessibleText)
      .filter((t) => t.trim().length > 0);
    if (extractedTexts.length === 0) return;

    const summary = summarizeCampaignFromSlides(extractedTexts);
    if (summary) setDescription(summary);
  }, [slides, isDescriptionManual]);

  const handleGenerateSummaryFromSlides = () => {
    const extractedTexts = slides
      .map((s) => s.accessibleText)
      .filter((t) => t.trim().length > 0);
    if (extractedTexts.length === 0) return;

    const summary = summarizeCampaignFromSlides(extractedTexts);
    if (summary) {
      setDescription(summary);
      setIsDescriptionManual(false);
    }
  };

  const handleClose = React.useCallback(() => {
    slidesRef.current.forEach((s) => URL.revokeObjectURL(s.previewUrl));
    void terminateSharedOcrWorker();
    resetModalState();
    onClose();
  }, [resetModalState, onClose]);

  React.useEffect(() => {
    return () => {
      void terminateSharedOcrWorker();
    };
  }, []);

  React.useEffect(() => {
    if (!isOpen) return;
    if (initialFiles && initialFiles.length > 0) {
      appendFiles(initialFiles);
    }
  }, [isOpen, initialFiles, appendFiles]);

  useModalAccessibility({
    isOpen,
    containerRef: modalBoxRef,
    onClose: handleClose,
    onArrowLeft:
      step === "preview" && slides.length > 1
        ? () =>
            setPreviewSlideIndex((prev) =>
              prev === 0 ? slides.length - 1 : prev - 1,
            )
        : undefined,
    onArrowRight:
      step === "preview" && slides.length > 1
        ? () =>
            setPreviewSlideIndex((prev) =>
              prev === slides.length - 1 ? 0 : prev + 1,
            )
        : undefined,
  });

  const handleRemoveSlide = (id: string) => {
    setSlides((prev) => {
      const target = prev.find((s) => s.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((s) => s.id !== id);
    });
  };

  const handleMoveSlide = (index: number, direction: -1 | 1) => {
    setSlides((prev) => {
      const targetIndex = index + direction;
      if (targetIndex < 0 || targetIndex >= prev.length) return prev;
      const copy = [...prev];
      const [item] = copy.splice(index, 1);
      copy.splice(targetIndex, 0, item);
      return copy;
    });
  };

  const handleSlideFieldChange = (
    id: string,
    field: "caption" | "accessibleText",
    value: string,
  ) => {
    setSlides((prev) =>
      prev.map((s) => (s.id === id ? { ...s, [field]: value } : s)),
    );
  };

  const handleGoToPreview = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) return setError("Informe o título da campanha.");
    if (!tag.trim()) return setError("Informe ou selecione a categoria/tag.");
    if (!date) return setError("Informe a data de publicação da campanha.");
    if (!description.trim())
      return setError("Informe uma descrição para a campanha.");
    if (slides.length === 0)
      return setError("Adicione pelo menos uma foto/cartaz para a campanha.");

    setError(null);
    setPreviewSlideIndex(0);
    setStep("preview");
  };

  const handleApproveAndPublish = async () => {
    setIsSubmitting(true);
    setError(null);
    try {
      await onSave({
        title: title.trim(),
        tag: tag.trim(),
        date,
        description: description.trim(),
        slides,
      });
      resetModalState();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Não foi possível publicar a campanha. Tente novamente.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const isAnyOcrProcessing = slides.some((s) => s.ocrStatus === "processing");

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="campaign-upload-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="upload-campaign-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={handleClose}
          className="campaign-modal-backdrop fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/65 backdrop-blur-sm"
        >
          <motion.div
            ref={modalBoxRef}
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={`campaign-popup-box w-full ${
              step === "preview" ? "max-w-4xl" : "max-w-2xl"
            } max-h-[92vh] bg-white rounded-3xl border border-gray-200 shadow-2xl flex flex-col overflow-hidden transition-all`}
          >
            <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-gray-100 shrink-0">
              <div className="flex flex-col gap-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-cipa">
                    Nova Campanha / Cartaz do Mês
                  </span>
                  <span className="text-xs text-gray-300">•</span>
                  <div className="flex items-center gap-1.5 text-[11px] font-bold">
                    <span
                      className={`px-2 py-0.5 rounded-full ${
                        step === "form"
                          ? "bg-cipa text-white"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      1. Dados, fotos e OCR
                    </span>
                    <span className="text-gray-400">→</span>
                    <span
                      className={`px-2 py-0.5 rounded-full ${
                        step === "preview"
                          ? "bg-cipa text-white"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      2. Pré-visualização obrigatória
                    </span>
                  </div>
                </div>

                <h2
                  id="upload-campaign-modal-title"
                  className="text-lg sm:text-xl font-bold text-gray-900"
                >
                  {step === "form"
                    ? "Enviar fotos e dados da campanha"
                    : "Confira como a campanha será exibida"}
                </h2>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Fechar modal de upload"
                className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {step === "form" ? (
              <form
                onSubmit={handleGoToPreview}
                className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-5"
              >
                {error && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700"
                  >
                    {error}
                  </div>
                )}

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="campaign-title"
                    className="text-xs font-bold text-gray-800"
                  >
                    Título da campanha <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="campaign-title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Ex.: Segurança Elétrica — Prevenção de Riscos Elétricos"
                    className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 shadow-sm focus:border-cipa focus:outline-none focus:ring-2 focus:ring-cipa/30"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="campaign-date"
                      className="text-xs font-bold text-gray-800 flex items-center gap-1.5"
                    >
                      <Calendar
                        className="w-3.5 h-3.5 text-cipa"
                        aria-hidden="true"
                      />
                      <span>
                        Data da campanha <span className="text-red-600">*</span>
                      </span>
                    </label>
                    <input
                      id="campaign-date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 shadow-sm focus:border-cipa focus:outline-none focus:ring-2 focus:ring-cipa/30"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="campaign-tag"
                      className="text-xs font-bold text-gray-800 flex items-center gap-1.5"
                    >
                      <Tag
                        className="w-3.5 h-3.5 text-cipa"
                        aria-hidden="true"
                      />
                      <span>
                        Categoria / Tag <span className="text-red-600">*</span>
                      </span>
                    </label>
                    <select
                      id="campaign-tag"
                      value={tag}
                      onChange={(e) => setTag(e.target.value)}
                      className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 shadow-sm focus:border-cipa focus:outline-none focus:ring-2 focus:ring-cipa/30 cursor-pointer"
                    >
                      {CIPA_SUGGESTED_TAGS.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label
                      htmlFor="campaign-description"
                      className="text-xs font-bold text-gray-800"
                    >
                      Descrição <span className="text-red-600">*</span>
                    </label>
                    {slides.some((s) => s.accessibleText.trim().length > 0) && (
                      <button
                        type="button"
                        onClick={handleGenerateSummaryFromSlides}
                        className="inline-flex items-center gap-1.5 text-[11px] font-bold text-cipa bg-cipa/10 hover:bg-cipa/15 px-2.5 py-1 rounded-full transition-colors cursor-pointer"
                      >
                        <Sparkles className="w-3 h-3" aria-hidden="true" />
                        <span>Gerar resumo das imagens</span>
                      </button>
                    )}
                  </div>
                  <textarea
                    id="campaign-description"
                    rows={3}
                    value={description}
                    onChange={(e) => {
                      const nextVal = e.target.value;
                      setDescription(nextVal);
                      setIsDescriptionManual(nextVal.trim().length > 0);
                    }}
                    placeholder={
                      isAnyOcrProcessing
                        ? "Lendo os cartazes para gerar um resumo automático da descrição..."
                        : "Descreva os principais objetivos e orientações desta campanha (ou gere automaticamente a partir das imagens)..."
                    }
                    className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 shadow-sm focus:border-cipa focus:outline-none focus:ring-2 focus:ring-cipa/30 resize-y"
                  />
                  {!isDescriptionManual && description.trim().length > 0 && (
                    <p className="text-[11px] text-gray-500">
                      Resumo gerado automaticamente a partir do texto lido nas
                      imagens — você pode editar livremente acima.
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-gray-800">
                      Fotos / Cartazes da campanha{" "}
                      <span className="text-red-600">*</span>
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] text-gray-500">
                        {slides.length}{" "}
                        {slides.length === 1
                          ? "imagem selecionada"
                          : "imagens selecionadas"}
                      </span>
                      {slides.length > 0 && (
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-cipa bg-cipa/10 hover:bg-cipa/15 px-2.5 py-1 rounded-full transition-colors cursor-pointer"
                        >
                          <ImagePlus className="w-3 h-3" aria-hidden="true" />
                          <span>Adicionar mais fotos</span>
                        </button>
                      )}
                    </div>
                  </div>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={(e) => {
                      appendFiles(e.target.files);
                      e.target.value = "";
                    }}
                    className="hidden"
                  />

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setIsDraggingOver(true);
                    }}
                    onDragLeave={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setIsDraggingOver(false);
                    }}
                    onDrop={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setIsDraggingOver(false);
                      appendFiles(e.dataTransfer.files);
                    }}
                    className={`w-full flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed text-center cursor-pointer transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cipa ${
                      slides.length > 0 ? "p-4" : "p-6"
                    } ${
                      isDraggingOver
                        ? "border-cipa bg-cipa/10"
                        : "border-gray-300 bg-[#f5f5f7] hover:border-cipa/70"
                    }`}
                  >
                    <ImagePlus
                      className="w-7 h-7 text-cipa"
                      aria-hidden="true"
                    />
                    <span className="text-xs sm:text-sm font-bold text-gray-800">
                      {slides.length > 0
                        ? "Clique ou arraste mais imagens para adicionar à campanha"
                        : "Clique para selecionar várias imagens (Ctrl/Shift) ou arraste-as aqui"}
                    </span>
                    <span className="text-[11px] text-gray-500">
                      Você pode adicionar quantos cartazes quiser (máx. 10 MB
                      por arquivo). O OCR lerá os textos automaticamente.
                    </span>
                  </button>

                  {slides.length > 0 && (
                    <div className="flex flex-col gap-3 mt-2">
                      <AnimatePresence initial={false}>
                        {slides.map((slide, index) => (
                          <CipaCampaignSlideItem
                            key={slide.id}
                            slide={slide}
                            index={index}
                            totalSlides={slides.length}
                            onFieldChange={handleSlideFieldChange}
                            onMove={handleMoveSlide}
                            onRemove={handleRemoveSlide}
                            onReprocessOcr={(id, file, opts) =>
                              void runOcrForSlide(id, file, opts)
                            }
                          />
                        ))}
                      </AnimatePresence>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-gray-100 mt-auto">
                  <span className="text-[11px] text-gray-500">
                    {isAnyOcrProcessing
                      ? "Leitura OCR em andamento em segundo plano..."
                      : "Revise os textos extraídos antes de avançar."}
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleClose}
                      className="text-xs font-bold bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2.5 rounded-full transition-colors cursor-pointer"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 text-xs font-bold bg-cipa hover:bg-cipa-hover text-white px-5 py-2.5 rounded-full shadow-sm transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Visualizar antes de postar</span>
                    </button>
                  </div>
                </div>
              </form>
            ) : (
              <div className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-4">
                {error && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700"
                  >
                    {error}
                  </div>
                )}

                <CipaCampaignUploadPreview
                  title={title}
                  tag={tag}
                  date={date}
                  description={description}
                  slides={slides}
                  previewSlideIndex={previewSlideIndex}
                  onSelectSlide={setPreviewSlideIndex}
                />

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-gray-100 mt-auto">
                  <button
                    type="button"
                    onClick={() => setStep("form")}
                    className="inline-flex items-center gap-2 text-xs font-bold bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2.5 rounded-full transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Voltar e corrigir</span>
                  </button>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleClose}
                      className="text-xs font-bold bg-white border border-gray-200 hover:bg-gray-100 text-gray-700 px-4 py-2.5 rounded-full transition-colors cursor-pointer"
                    >
                      Cancelar
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleApproveAndPublish()}
                      disabled={isAnyOcrProcessing || isSubmitting}
                      className="inline-flex items-center gap-2 text-xs font-bold bg-cipa hover:bg-cipa-hover text-white px-5 py-2.5 rounded-full shadow-sm transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <Loader2
                          className="w-4 h-4 animate-spin"
                          aria-hidden="true"
                        />
                      ) : (
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      )}
                      <span>
                        {isSubmitting
                          ? "Publicando..."
                          : "Aprovar e postar campanha"}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
