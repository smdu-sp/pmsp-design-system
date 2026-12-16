import * as React from 'react';
import { VariantProps } from 'class-variance-authority';
import { d as buttonVariants, B as ButtonRoundedOption, b as ButtonTheme } from './button-KkM4_cWt.mjs';
export { a as ButtonSize, c as ButtonVariant } from './button-KkM4_cWt.mjs';
import { i as TableFilterType, h as TableFilterOption } from './Table-H-jolelK.mjs';
export { C as Card, a as CardProps, T as Table, b as TableBody, c as TableCaption, d as TableCaptionProps, e as TableCell, f as TableCellProps, g as TableColumn, j as TableFooter, k as TableHead, l as TableHeadProps, m as TableHeader, n as TablePagination, o as TablePaginationProps, p as TableProps, q as TableRow, r as TableRowProps, s as cardVariants, t as tableVariants } from './Table-H-jolelK.mjs';
import * as class_variance_authority_types from 'class-variance-authority/types';
import './intranetCard-CskI_nwG.mjs';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, Omit<VariantProps<typeof buttonVariants>, "rounded"> {
    asChild?: boolean;
    rounded?: ButtonRoundedOption | boolean;
    /** Tema visual do botão ('default' | 'intranet') */
    theme?: ButtonTheme;
    /** Cor de fundo customizada (hexadecimal '#...' ou variável CSS 'var(--...)' / '--...') */
    backgroundColor?: string;
    /** Cor do texto customizada (hexadecimal '#...' ou variável CSS 'var(--...)' / '--...') */
    textColor?: string;
    /** Raio da borda customizado (ex: '8px', '1rem', '9999px' ou valor numérico) */
    borderRadius?: string | number;
    /** Exibir ícone à esquerda (booleano) */
    iconLeft?: boolean;
    /** Exibir ícone à direita (booleano) */
    iconRight?: boolean;
    /** Elemento de ícone personalizado à esquerda */
    leftIcon?: React.ReactNode;
    /** Elemento de ícone personalizado à direita */
    rightIcon?: React.ReactNode;
    /** Indica se o botão está em estado de carregamento / ação assíncrona */
    isLoading?: boolean;
    /** Texto anunciado para leitores de tela durante o carregamento (padrão: "Carregando...") */
    loadingText?: string;
}
declare const Button: React.ForwardRefExoticComponent<ButtonProps & React.RefAttributes<HTMLButtonElement>>;

interface TableColumnFilterProps {
    /** Rótulo ou título da coluna associada */
    columnTitle?: React.ReactNode;
    /** Tipo de filtro exibido: 'checkbox' | 'select' | 'text' */
    filterType?: TableFilterType;
    /** Lista de opções disponíveis */
    options?: (string | TableFilterOption)[];
    /** Valor atual selecionado */
    value?: any;
    /** Callback acionado ao alterar os valores do filtro */
    onChange?: (value: any) => void;
    /** Placeholder customizado para o campo de busca/texto */
    placeholder?: string;
    /** Alinhamento do dropdown em relação ao cabeçalho */
    align?: "left" | "center" | "right";
    /** Rótulo acessível adicional para o botão */
    ariaLabel?: string;
    /** Indica se está sendo exibido em cabeçalho azul anil do Sistema-CAF */
    isCaf?: boolean;
}
declare const TableColumnFilter: React.ForwardRefExoticComponent<TableColumnFilterProps & React.RefAttributes<HTMLDivElement>>;

type DropdownAlign = "left" | "center" | "right";
type DropdownSize = "sm" | "md" | "lg";
type DropdownVariant = "outline" | "primary" | "secondary" | "ghost";

interface DropdownProps {
    /** Estado de abertura controlado */
    open?: boolean;
    /** Estado de abertura inicial em modo não controlado */
    defaultOpen?: boolean;
    /** Callback acionado ao alterar o estado de abertura */
    onOpenChange?: (open: boolean) => void;
    /** Elemento ou função renderizadora que atua como gatilho customizado do dropdown */
    trigger?: React.ReactNode | ((props: {
        isOpen: boolean;
        toggle: () => void;
    }) => React.ReactNode);
    /** Texto ou rótulo exibido no botão gatilho padrão */
    label?: React.ReactNode;
    /** Alias para o rótulo do gatilho padrão */
    triggerText?: React.ReactNode;
    /** Exibir ícone à esquerda no botão gatilho padrão */
    iconLeft?: boolean;
    /** Exibir ícone à direita no botão gatilho padrão */
    iconRight?: boolean;
    /** Elemento de ícone personalizado à esquerda */
    leftIcon?: React.ReactNode;
    /** Elemento de ícone personalizado à direita */
    rightIcon?: React.ReactNode;
    /** Classes CSS adicionais para o botão gatilho padrão */
    triggerClassName?: string;
    /** Variante visual do botão gatilho padrão */
    triggerVariant?: DropdownVariant;
    /** Tamanho do botão gatilho padrão */
    size?: DropdownSize;
    /** Conteúdo exibido dentro do menu dropdown */
    children: React.ReactNode;
    /** Alinhamento horizontal do menu em relação ao gatilho */
    align?: DropdownAlign;
    /** Classes CSS adicionais para o container flutuante do popover */
    className?: string;
    /** Estilos inline adicionais para o container do popover */
    style?: React.CSSProperties;
    /** Largura máxima ou largura personalizada do dropdown (padrão: 260px) */
    width?: number;
    /** Duração em milissegundos da animação de opacidade ao abrir e fechar (padrão: 200) */
    animationDuration?: number;
    /** Se o dropdown deve ser renderizado via Portal diretamente no document.body (padrão: true) */
    portal?: boolean;
    /** Rótulo acessível da janela do dropdown */
    ariaLabel?: string;
    /** Papel semântico ARIA do container do dropdown ('dialog' | 'menu', padrão: 'dialog') */
    role?: "dialog" | "menu";
}
interface DropdownItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    /** Rótulo ou conteúdo textual do item */
    label?: React.ReactNode;
    /** Exibir ícone à esquerda */
    iconLeft?: boolean;
    /** Exibir ícone à direita */
    iconRight?: boolean;
    /** Elemento de ícone personalizado à esquerda */
    leftIcon?: React.ReactNode;
    /** Elemento de ícone personalizado à direita */
    rightIcon?: React.ReactNode;
    /** Variante de cor do item ('default' | 'danger') */
    variant?: "default" | "danger";
}
declare const DropdownItem: React.ForwardRefExoticComponent<DropdownItemProps & React.RefAttributes<HTMLButtonElement>>;
declare const Dropdown: React.ForwardRefExoticComponent<DropdownProps & React.RefAttributes<HTMLDivElement>> & {
    Item: React.ForwardRefExoticComponent<DropdownItemProps & React.RefAttributes<HTMLButtonElement>>;
};

declare const badgeVariants: (props?: ({
    variant?: "secondary" | "default" | "outline" | "info" | "success" | "warning" | "destructive" | "pmsp" | null | undefined;
    size?: "sm" | "md" | "lg" | null | undefined;
    pill?: boolean | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {
    /** Ícone exibido à esquerda */
    icon?: React.ReactNode;
    /** Exibir botão de remoção/fechar no badge */
    onRemove?: () => void;
    /** Label de acessibilidade para o botão de remoção */
    removeAriaLabel?: string;
}
declare const Badge: React.ForwardRefExoticComponent<BadgeProps & React.RefAttributes<HTMLSpanElement>>;

declare const alertVariants: (props?: ({
    variant?: "info" | "success" | "warning" | "destructive" | "neutral" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;

interface AlertProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title">, VariantProps<typeof alertVariants> {
    /** Título em destaque do alerta */
    title?: React.ReactNode;
    /** Ícone customizado ou false para ocultar */
    icon?: React.ReactNode | boolean;
    /** Callback acionado ao clicar no botão de fechar */
    onClose?: () => void;
    /** Label de acessibilidade para o botão fechar */
    closeAriaLabel?: string;
    /** Ação ou botão opcional exibido à direita/rodapé */
    action?: React.ReactNode;
}
declare const Alert: React.ForwardRefExoticComponent<AlertProps & React.RefAttributes<HTMLDivElement>>;

declare const inputVariants: (props?: ({
    variant?: "default" | "pmsp" | "error" | null | undefined;
    inputSize?: "sm" | "md" | "lg" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;

interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">, VariantProps<typeof inputVariants> {
    /** Ícone exibido à esquerda dentro do campo */
    leftIcon?: React.ReactNode;
    /** Ícone ou elemento exibido à direita dentro do campo */
    rightIcon?: React.ReactNode;
    /** Indica estado de erro visual e semântico */
    isInvalid?: boolean;
    /** Exibe indicador de carregamento à direita */
    isLoading?: boolean;
}
declare const Input: React.ForwardRefExoticComponent<InputProps & React.RefAttributes<HTMLInputElement>>;
interface FormFieldProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Rótulo textual do campo */
    label?: string;
    /** Identificador único do input associado */
    htmlFor?: string;
    /** Marca o campo com asterisco de obrigatoriedade */
    required?: boolean;
    /** Texto explicativo ou de instrução */
    helperText?: string;
    /** Mensagem de erro exibida quando o campo é inválido */
    errorMessage?: string;
}
declare const FormField: React.ForwardRefExoticComponent<FormFieldProps & React.RefAttributes<HTMLDivElement>>;

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    /** Indica estado de erro */
    isInvalid?: boolean;
    /** Exibe contador dinâmico de caracteres quando maxLength é informado */
    showCount?: boolean;
}
declare const Textarea: React.ForwardRefExoticComponent<TextareaProps & React.RefAttributes<HTMLTextAreaElement>>;

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Formato do placeholder ('text' | 'circular' | 'rectangular') */
    shape?: "text" | "circular" | "rectangular";
}
declare const Skeleton: React.ForwardRefExoticComponent<SkeletonProps & React.RefAttributes<HTMLDivElement>>;

interface ModalProps {
    /** Controla visibilidade do modal */
    isOpen: boolean;
    /** Callback acionado ao fechar (via ESC, botão fechar ou clique no overlay) */
    onClose: () => void;
    /** Título do modal */
    title?: React.ReactNode;
    /** Descrição ou subtítulo do modal */
    description?: React.ReactNode;
    /** Largura máxima do modal ('sm' | 'md' | 'lg' | 'xl' | 'full') */
    maxWidth?: "sm" | "md" | "lg" | "xl" | "full";
    /** Conteúdo do modal */
    children?: React.ReactNode;
    /** Rodapé com botões de ação */
    footer?: React.ReactNode;
    /** Ocultar botão de fechar no cabeçalho */
    hideCloseButton?: boolean;
}
declare const Modal: React.FC<ModalProps>;

interface TabsProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Valor da aba ativa em modo controlado */
    value?: string;
    /** Valor inicial em modo não controlado */
    defaultValue?: string;
    /** Callback acionado ao trocar de aba */
    onValueChange?: (value: string) => void;
    /** Orientação do tablist ('horizontal' | 'vertical') */
    orientation?: "horizontal" | "vertical";
}
declare const Tabs: React.ForwardRefExoticComponent<TabsProps & React.RefAttributes<HTMLDivElement>>;
interface TabsListProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: "pills" | "underline" | "boxed";
}
declare const TabsList: React.ForwardRefExoticComponent<TabsListProps & React.RefAttributes<HTMLDivElement>>;
interface TabsTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    /** Identificador único desta aba */
    value: string;
}
declare const TabsTrigger: React.ForwardRefExoticComponent<TabsTriggerProps & React.RefAttributes<HTMLButtonElement>>;
interface TabsContentProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Identificador correspondente ao TabsTrigger */
    value: string;
}
declare const TabsContent: React.ForwardRefExoticComponent<TabsContentProps & React.RefAttributes<HTMLDivElement>>;

declare const Breadcrumb: React.ForwardRefExoticComponent<Omit<React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>, "ref"> & {
    separator?: React.ReactNode;
} & React.RefAttributes<HTMLElement>>;
declare const BreadcrumbList: React.ForwardRefExoticComponent<Omit<React.DetailedHTMLProps<React.OlHTMLAttributes<HTMLOListElement>, HTMLOListElement>, "ref"> & React.RefAttributes<HTMLOListElement>>;
declare const BreadcrumbItem: React.ForwardRefExoticComponent<Omit<React.DetailedHTMLProps<React.LiHTMLAttributes<HTMLLIElement>, HTMLLIElement>, "ref"> & React.RefAttributes<HTMLLIElement>>;
declare const BreadcrumbLink: React.ForwardRefExoticComponent<Omit<React.DetailedHTMLProps<React.AnchorHTMLAttributes<HTMLAnchorElement>, HTMLAnchorElement>, "ref"> & {
    asChild?: boolean;
} & React.RefAttributes<HTMLAnchorElement>>;
declare const BreadcrumbPage: React.ForwardRefExoticComponent<Omit<React.DetailedHTMLProps<React.HTMLAttributes<HTMLSpanElement>, HTMLSpanElement>, "ref"> & React.RefAttributes<HTMLSpanElement>>;
declare const BreadcrumbSeparator: {
    ({ children, className, ...props }: React.ComponentProps<"li">): React.JSX.Element;
    displayName: string;
};
declare const BreadcrumbEllipsis: {
    ({ className, ...props }: React.ComponentProps<"span">): React.JSX.Element;
    displayName: string;
};

interface TooltipProps {
    /** Texto ou conteúdo explicativo do tooltip */
    content: React.ReactNode;
    /** Posição relativa ao elemento gatilho ('top' | 'bottom' | 'left' | 'right') */
    position?: "top" | "bottom" | "left" | "right";
    /** Delay em milissegundos antes de exibir (padrão: 150ms) */
    delay?: number;
    /** Elemento que recebe o tooltip */
    children: React.ReactElement;
    className?: string;
}
declare const Tooltip: React.FC<TooltipProps>;

interface AccessibilityBarProps extends React.HTMLAttributes<HTMLDivElement> {
    /** ID do contêiner do conteúdo principal para o atalho de pular */
    contentId?: string;
    /** ID do menu de navegação */
    menuId?: string;
    /** ID do campo de busca */
    searchId?: string;
    /** ID do rodapé */
    footerId?: string;
    /** Callback acionado ao alterar o tamanho da fonte (percentual, ex: 90, 100, 110, 120) */
    onFontSizeChange?: (scale: number) => void;
    /** Callback acionado ao alternar alto contraste */
    onToggleContrast?: (isHighContrast: boolean) => void;
}
declare const AccessibilityBar: React.ForwardRefExoticComponent<AccessibilityBarProps & React.RefAttributes<HTMLDivElement>>;

type ToastVariant = "info" | "success" | "warning" | "destructive";
interface ToastOptions {
    id?: string;
    title?: React.ReactNode;
    description?: React.ReactNode;
    variant?: ToastVariant;
    duration?: number;
}
interface ToastContextValue {
    toast: (options: ToastOptions) => void;
    dismiss: (id: string) => void;
}
declare const useToast: () => ToastContextValue;
declare const ToastProvider: React.FC<{
    children: React.ReactNode;
}>;

export { AccessibilityBar, Alert, Badge, Breadcrumb, BreadcrumbEllipsis, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator, Button, ButtonRoundedOption, ButtonTheme, Dropdown, DropdownItem, FormField, Input, Modal, Skeleton, TableColumnFilter, TableFilterOption, TableFilterType, Tabs, TabsContent, TabsList, TabsTrigger, Textarea, ToastProvider, Tooltip, buttonVariants, useToast };
export type { AccessibilityBarProps, AlertProps, BadgeProps, ButtonProps, DropdownItemProps, DropdownProps, FormFieldProps, InputProps, ModalProps, SkeletonProps, TableColumnFilterProps, TabsContentProps, TabsListProps, TabsProps, TabsTriggerProps, TextareaProps, ToastOptions, ToastVariant, TooltipProps };
