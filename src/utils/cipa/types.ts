export interface CipaNavItem {
  label: string;
  href: string;
}

export interface CampaignSlide {
  /** Caminho ou URL da imagem principal (desktop 16:9) */
  desktopSrc: string;
  /** Opcional: arte dedicada para mobile (9:16) */
  mobileSrc?: string;
  caption?: string;
  /** Texto extraído via OCR ou descrito para leitores de tela e acessibilidade */
  accessibleText?: string;
}

export interface CampaignItem {
  id: string;
  folderName: string;
  day: number;
  monthNumber: number;
  month: string;
  year: string;
  /** Ex.: "09/09/2026" */
  dateFormatted: string;
  /** Ex.: "09 de Setembro" */
  dateLabel: string;
  tag: string;
  title: string;
  description: string;
  images: CampaignSlide[];
}

export type OcrStatus = "idle" | "processing" | "done" | "error";

export interface UploadedCampaignSlide {
  id: string;
  file: File;
  previewUrl: string;
  caption: string;
  accessibleText: string;
  ocrStatus: OcrStatus;
  ocrProgress: number;
}

export interface CampaignUploadData {
  title: string;
  tag: string;
  date: string;
  description: string;
  slides: UploadedCampaignSlide[];
}

export interface CipaPerson {
  id: number | string;
  name: string;
  role?: string;
  unit?: string;
  department?: string;
  photoUrl?: string;
}

export interface CipaFaqItem {
  id: number | string;
  question: string;
  answer: string;
}
