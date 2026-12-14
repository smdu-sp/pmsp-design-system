import * as React from 'react';
import { CardProps, TableColumn, TableProps } from './core.mjs';
import 'class-variance-authority';
import 'class-variance-authority/types';
import './intranetCard-CskI_nwG.mjs';

interface CafCardSampleAction {
    id: string;
    title: string;
    subtitle: string;
}
/**
 * Ações e exemplos predefinidos para os cards de atalho do Sistema-CAF.
 */
declare const CAF_CARD_SAMPLE_ACTIONS: CafCardSampleAction[];

interface CafCardProps extends Omit<CardProps, "variant"> {
    variant?: "caf";
}

/**
 * Componente de Card especializado para ações e atalhos do **Sistema-CAF**.
 *
 * Características de design:
 * - Botão/ícone circular com borda sutil à esquerda (padrão: ícone `+` / Plus).
 * - Título em negrito (`font-bold text-slate-900`) com transição suave ao passar o cursor.
 * - Subtexto descritivo explicativo (`text-slate-500 text-xs sm:text-sm`).
 * - Fundo branco puro, borda arredondada (`rounded-2xl`), sombra sutil (`shadow-xs`) e estados interativos (`hover`, `active`).
 */
declare const CafCard: React.ForwardRefExoticComponent<CafCardProps & React.RefAttributes<HTMLElement>>;

interface CafTableRowData {
    id: string | number;
    avaliacao: number;
    sala: string;
    periodo: string;
    observacao: string;
    criadoEm: string;
}
/**
 * Dados de demonstração inicial extraídos do layout de referência do Sistema-CAF.
 */
declare const CAF_TABLE_SAMPLE_DATA: CafTableRowData[];
/**
 * Conjunto completo para demonstração de paginação e filtros no Sistema-CAF.
 */
declare const CAF_TABLE_FULL_DATA: CafTableRowData[];
/**
 * Opções padrão para o seletor de quantidade de itens por página do CafTable.
 */
declare const CAF_DEFAULT_PAGE_SIZE_OPTIONS: number[];

interface CafScoreBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
    score: number | string;
    threshold?: number;
}
/**
 * Badge em formato de pílula para exibição da nota de Avaliação do Sistema-CAF.
 * Exibe fundo azul escuro (#0b3299) para notas elevadas (>= 7.0) e contorno cinza com fundo branco para notas inferiores.
 */
declare const CafScoreBadge: React.FC<CafScoreBadgeProps>;
/**
 * Definição padrão de colunas para o Sistema-CAF com renderização semântica da nota de avaliação.
 */
declare const CAF_DEFAULT_COLUMNS: TableColumn<CafTableRowData>[];
interface CafTableProps extends Omit<TableProps, "variant"> {
    variant?: "caf";
}
/**
 * Componente de Tabela especializado para o **Sistema-CAF**.
 * Apresenta cabeçalho azul anil (#0b3299), tipografia com alto contraste,
 * badges de avaliação destacados e barra de paginação responsiva com seletor customizado de itens por página.
 * Nota: A coluna 'Avaliação' possui filtro desabilitado por especificação de design.
 */
declare const CafTable: React.ForwardRefExoticComponent<CafTableProps & React.RefAttributes<HTMLTableElement>>;

interface CafHeaderNavItem {
    /** Identificador único do item de navegação */
    id: string;
    /** Rótulo textual ou elemento renderizado do item */
    label: React.ReactNode;
    /** URL de destino do item de navegação */
    href: string;
    /** Rota interna opcional do Next.js */
    route?: string;
    /** Ícone opcional exibido ao lado do texto */
    icon?: React.ReactNode;
    /** Badge numérico ou tag informativa complementar */
    badge?: React.ReactNode;
    /** Se o item está desabilitado para interação */
    disabled?: boolean;
}
/**
 * Itens padrão de navegação do Sistema-CAF extraídos diretamente do design de referência.
 * Cada item possui id, label e href associado.
 */
declare const CAF_DEFAULT_HEADER_ITEMS: CafHeaderNavItem[];
/**
 * Garante que todos os itens de navegação recebam um href definido (usando href, route ou derivando de id).
 */
declare function resolveCafHeaderItems<T extends {
    id: string;
    label: React.ReactNode;
    href?: string;
    route?: string;
}>(items: T[]): Array<T & {
    href: string;
}>;
/**
 * Renderiza o elemento de badge de um item do CafHeader com estilos adequados ao estado (ativo ou inativo).
 * Se o badge for um número ou texto simples recebido externamente, aplica automaticamente a pílula adaptativa.
 */
declare function renderCafHeaderBadge(badge: React.ReactNode, isActive: boolean): React.ReactNode;
type CafHeaderVariant = "floating" | "fixed" | "full";

interface CafHeaderProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSelect"> {
    /** Lista de itens de navegação do header (cada item possui id, label e href) */
    items?: CafHeaderNavItem[];
    /** Valores de badges recebidos externamente indexados pelo id do item (ex: { avaliacoes: 12, salas: 48 }) */
    badges?: Record<string, React.ReactNode>;
    /** Identificador do item atualmente ativo (modo controlado, use null para nenhum) */
    activeId?: string | null;
    /** Identificador do item ativo inicial (modo não controlado, use null para nenhum) */
    defaultActiveId?: string | null;
    /** Permite desselecionar o item clicando novamente sobre ele (padrão: true) */
    allowDeselect?: boolean;
    /** Callback acionado ao alterar o item ativo */
    onActiveChange?: (id: string | null) => void;
    /** Callback acionado ao clicar em um item de navegação */
    onItemClick?: (item: CafHeaderNavItem, index: number) => void;
    /** Alinhamento horizontal dos itens ('start' | 'center' | 'end' | 'between') */
    align?: "start" | "center" | "end" | "between";
    /** Variante visual de container ('floating' | 'fixed' | 'full') */
    variant?: CafHeaderVariant;
    /** Elemento opcional exibido no canto esquerdo (ex: logotipo da instituição ou título) */
    logo?: React.ReactNode;
    /** Elemento opcional exibido no canto direito (ex: usuário logado, notificações, botão de sair) */
    rightContent?: React.ReactNode;
    /** Estilo inline adicional para customização */
    style?: React.CSSProperties;
}
/**
 * Componente de Cabeçalho / Barra de Navegação especializado para o **Sistema-CAF**.
 *
 * Apresenta:
 * - Fundo branco puro em container arredondado (`rounded-2xl`) com borda suave.
 * - Efeito ao clicar / selecionar: fundo azul anil sólido (#0b3299) com texto em branco (`font-semibold`).
 * - Efeito no hover de itens não selecionados: fundo azul suave/translúcido (#0b3299/10) com texto em azul anil.
 * - Cada item possui rota/URL de destino (`href`), garantindo navegação com Next.js Link e acessibilidade.
 */
declare const CafHeader: React.ForwardRefExoticComponent<CafHeaderProps & React.RefAttributes<HTMLElement>>;

export { CAF_CARD_SAMPLE_ACTIONS, CAF_DEFAULT_COLUMNS, CAF_DEFAULT_HEADER_ITEMS, CAF_DEFAULT_PAGE_SIZE_OPTIONS, CAF_TABLE_FULL_DATA, CAF_TABLE_SAMPLE_DATA, CafCard, CafHeader, CafScoreBadge, CafTable, renderCafHeaderBadge, resolveCafHeaderItems };
export type { CafCardProps, CafHeaderNavItem, CafHeaderProps, CafScoreBadgeProps, CafTableProps, CafTableRowData };
