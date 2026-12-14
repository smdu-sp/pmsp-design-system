import * as React from 'react';
import { HTMLMotionProps } from 'framer-motion';

interface CipaMotionProviderProps {
    children: React.ReactNode;
}
declare function CipaMotionProvider({ children }: CipaMotionProviderProps): React.JSX.Element;

interface CipaFadeInProps extends HTMLMotionProps<"div"> {
    delay?: number;
    y?: number;
}
declare function CipaFadeIn({ children, delay, y, className, ...rest }: CipaFadeInProps): React.JSX.Element;
interface CipaStaggerGridProps {
    children: React.ReactNode;
    className?: string;
}
declare function CipaStaggerGrid({ children, className, }: CipaStaggerGridProps): React.JSX.Element;
interface CipaStaggerItemProps {
    children: React.ReactNode;
    className?: string;
}
declare function CipaStaggerItem({ children, className, }: CipaStaggerItemProps): React.JSX.Element;

type CipaButtonVariant = "primary" | "secondary" | "inverse" | "outline";
interface CipaButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "title"> {
    /** Texto exibido no botão (compatível com a API original do módulo CIPA) */
    title?: string;
    /** Variante visual do botão CIPA */
    variant?: CipaButtonVariant;
    /** Ícone opcional exibido à direita do texto */
    icon?: React.ReactNode;
    /** Ícone opcional exibido à esquerda do texto */
    leftIcon?: React.ReactNode;
    /** Conteúdo alternativo caso não seja passada a prop `title` */
    children?: React.ReactNode;
}
declare const CipaButton: React.ForwardRefExoticComponent<CipaButtonProps & React.RefAttributes<HTMLButtonElement>>;

interface CipaAccessibilityBarProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Persiste preferências em localStorage e aplica no documentElement (padrão: true) */
    persistStorage?: boolean;
    /** Callback acionado ao alterar o percentual da fonte (85 a 140) */
    onFontSizeChange?: (fontSize: number) => void;
    /** Callback acionado ao alternar o modo de alto contraste */
    onHighContrastChange?: (enabled: boolean) => void;
}
declare function CipaAccessibilityBar({ persistStorage, onFontSizeChange, onHighContrastChange, className, ...props }: CipaAccessibilityBarProps): React.JSX.Element;

interface CipaAlertBannerProps extends React.HTMLAttributes<HTMLDivElement> {
    message?: string;
    buttonTitle?: string;
    href?: string;
    onButtonClick?: () => void;
}
declare function CipaAlertBanner({ message, buttonTitle, href, onButtonClick, className, ...props }: CipaAlertBannerProps): React.JSX.Element;

interface CipaNavItem {
    label: string;
    href: string;
}
interface CampaignSlide {
    /** Caminho ou URL da imagem principal (desktop 16:9) */
    desktopSrc: string;
    /** Opcional: arte dedicada para mobile (9:16) */
    mobileSrc?: string;
    caption?: string;
    /** Texto extraído via OCR ou descrito para leitores de tela e acessibilidade */
    accessibleText?: string;
}
interface CampaignItem {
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
type OcrStatus = "idle" | "processing" | "done" | "error";
interface UploadedCampaignSlide {
    id: string;
    file: File;
    previewUrl: string;
    caption: string;
    accessibleText: string;
    ocrStatus: OcrStatus;
    ocrProgress: number;
}
interface CampaignUploadData {
    title: string;
    tag: string;
    date: string;
    description: string;
    slides: UploadedCampaignSlide[];
}
interface CipaFaqItem {
    id: number | string;
    question: string;
    answer: string;
}

interface CipaHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Itens de navegação exibidos no header desktop e no menu mobile */
    items?: readonly CipaNavItem[];
    /** Caminho ativo atual para destacar o item selecionado (ex.: "/cipa/campanhas") */
    activeHref?: string;
    /** Título principal da marca */
    brandTitle?: string;
    /** Subtítulo institucional abaixo da marca */
    brandSubtitle?: string;
    /** Caminho do logotipo (padrão: "/cipa/logo-cipa.svg") */
    logoSrc?: string;
    /** Elemento de logo customizado (substitui `logoSrc`) */
    logo?: React.ReactNode;
    /** URL do link da marca */
    homeHref?: string;
    /** Callback acionado ao clicar em um item de navegação (previne navegação real se fornecido) */
    onNavigate?: (href: string, item?: CipaNavItem) => void;
}
declare function CipaHeader({ items, activeHref, brandTitle, brandSubtitle, logoSrc, logo, homeHref, onNavigate, className, ...props }: CipaHeaderProps): React.JSX.Element;

interface CipaFooterProps extends React.HTMLAttributes<HTMLElement> {
    institutionLabel?: string;
    email?: string;
    contactHref?: string;
    contactLabel?: string;
}
declare function CipaFooter({ institutionLabel, email, contactHref, contactLabel, className, ...props }: CipaFooterProps): React.JSX.Element;

interface CipaBackLinkProps {
    href?: string;
    label?: string;
    onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
    className?: string;
}
declare function CipaBackLink({ href, label, onClick, className, }: CipaBackLinkProps): React.JSX.Element;

interface CipaPageHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
    title: string;
    description?: string;
    badge?: string;
    actions?: React.ReactNode;
    showBorder?: boolean;
    backHref?: string;
    backLabel?: string;
    hideBackLink?: boolean;
    onBackClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}
declare function CipaPageHeader({ title, description, badge, actions, showBorder, backHref, backLabel, hideBackLink, onBackClick, className, ...props }: CipaPageHeaderProps): React.JSX.Element;

interface CipaVideoCardProps {
    id: number | string;
    title?: string;
    description?: string;
    category?: string;
    duration?: string;
    status?: string;
    hasCaptions?: boolean;
    onSelect?: () => void;
    className?: string;
}
declare function CipaVideoCard({ id, title, description, category, duration, status, hasCaptions, onSelect, className, }: CipaVideoCardProps): React.JSX.Element;

type CipaCardVariant = "info" | "quick-access" | "contact" | "contact-highlight" | "topic" | "member";
interface CipaCardProps {
    /** Variante visual do card CIPA */
    variant?: CipaCardVariant;
    /** Título principal do card */
    title: string;
    /** Descrição / subtítulo */
    description?: string;
    /** Lista de tópicos (variante `info`) */
    list?: string[];
    /** Ícone exibido no card (`quick-access`, `contact`, `contact-highlight`) */
    icon?: React.ReactNode;
    /** Link de destino (`quick-access`, `contact`, `contact-highlight`) */
    href?: string;
    /** Texto do link/botão de ação */
    actionLabel?: string;
    /** Valor copiável exibido como link mailto ou texto com botão de copiar (`contact`) */
    copyValue?: string;
    /** Estado selecionado para a variante `topic` */
    selected?: boolean;
    /** Callback de clique (`topic`, `quick-access`) */
    onClick?: () => void;
    /** Unidade/setor do integrante (`member`) */
    unit?: string;
    /** Cargo do integrante (`member`) */
    role?: string;
    /** URL da foto do integrante (`member`) */
    photoUrl?: string;
    /** Classes adicionais */
    className?: string;
}
declare function CipaCard({ variant, title, description, list, icon, href, actionLabel, copyValue, selected, onClick, unit, role, photoUrl, className, }: CipaCardProps): React.JSX.Element;

interface CipaAccordionProps extends React.HTMLAttributes<HTMLDivElement> {
    items: CipaFaqItem[];
    defaultOpenId?: number | string | null;
}
declare function CipaAccordion({ items, defaultOpenId, className, ...props }: CipaAccordionProps): React.JSX.Element;

interface CipaTempCampaignsContextValue {
    tempCampaigns: CampaignItem[];
    latestTempCampaign: CampaignItem | null;
    addTempCampaign: (campaign: CampaignItem) => void;
    clearTempCampaigns: () => void;
}
declare function CipaTempCampaignsProvider({ children, }: {
    children: React.ReactNode;
}): React.JSX.Element;
declare function useCipaTempCampaigns(): CipaTempCampaignsContextValue;

interface CipaCampaignArtProps {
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
declare function CipaCampaignArt({ slide, campaignTitle, dateBadge, inModal, }: CipaCampaignArtProps): React.JSX.Element;

interface CipaCampaignCardProps {
    campaign: CampaignItem;
    index: number;
    onOpen: (campaign: CampaignItem) => void;
}
declare function CipaCampaignCard({ campaign, index, onOpen, }: CipaCampaignCardProps): React.JSX.Element;

interface CipaCampaignLightboxProps {
    campaign: CampaignItem | null;
    onClose: () => void;
}
declare function CipaCampaignLightbox({ campaign, onClose, }: CipaCampaignLightboxProps): React.JSX.Element;

interface OcrExtractionOptions {
    /** Inverte cores do canvas para melhorar leitura de textos claros em fundos escuros */
    inverted?: boolean;
    /** Caminho opcional para os arquivos traineddata (ex.: "/tessdata"). Se omitido, usa o padrão do Tesseract.js */
    langPath?: string;
}

interface CipaCampaignSlideItemProps {
    slide: UploadedCampaignSlide;
    index: number;
    totalSlides: number;
    onFieldChange: (id: string, field: "caption" | "accessibleText", value: string) => void;
    onMove: (index: number, direction: -1 | 1) => void;
    onRemove: (id: string) => void;
    onReprocessOcr: (id: string, file: File, options?: OcrExtractionOptions) => void;
}
declare function CipaCampaignSlideItem({ slide, index, totalSlides, onFieldChange, onMove, onRemove, onReprocessOcr, }: CipaCampaignSlideItemProps): React.JSX.Element;

interface CipaCampaignPreviewProps {
    title: string;
    tag: string;
    date: string;
    description: string;
    slides: UploadedCampaignSlide[];
    previewSlideIndex: number;
    onSelectSlide: (index: number) => void;
}
declare function CipaCampaignPreview({ title, tag, date, description, slides, previewSlideIndex, onSelectSlide, }: CipaCampaignPreviewProps): React.JSX.Element;

interface CipaCampaignUploadModalProps {
    isOpen: boolean;
    initialFiles?: File[];
    /** Caminho opcional dos arquivos traineddata do Tesseract.js (ex.: "/tessdata") */
    ocrLangPath?: string;
    onClose: () => void;
    onSave: (data: CampaignUploadData) => Promise<void> | void;
}
declare function CipaCampaignUploadModal({ isOpen, initialFiles, ocrLangPath, onClose, onSave, }: CipaCampaignUploadModalProps): React.JSX.Element;

export { CipaAccessibilityBar, CipaAccordion, CipaAlertBanner, CipaBackLink, CipaButton, CipaCampaignArt, CipaCampaignCard, CipaCampaignLightbox, CipaCampaignPreview, CipaCampaignSlideItem, CipaCampaignUploadModal, CipaCard, CipaFadeIn, CipaFooter, CipaHeader, CipaMotionProvider, CipaPageHeader, CipaStaggerGrid, CipaStaggerItem, CipaTempCampaignsProvider, CipaVideoCard, useCipaTempCampaigns };
export type { CipaAccessibilityBarProps, CipaAccordionProps, CipaAlertBannerProps, CipaBackLinkProps, CipaButtonProps, CipaButtonVariant, CipaCampaignArtProps, CipaCampaignCardProps, CipaCampaignLightboxProps, CipaCampaignPreviewProps, CipaCampaignSlideItemProps, CipaCampaignUploadModalProps, CipaCardProps, CipaCardVariant, CipaFadeInProps, CipaFooterProps, CipaHeaderProps, CipaMotionProviderProps, CipaPageHeaderProps, CipaStaggerGridProps, CipaStaggerItemProps, CipaTempCampaignsContextValue, CipaVideoCardProps };
