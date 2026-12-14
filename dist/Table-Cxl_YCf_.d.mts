import * as React from 'react';
import { VariantProps } from 'class-variance-authority';
import * as class_variance_authority_types from 'class-variance-authority/types';
import { I as IntranetCardAvatar, a as IntranetCardTextItem } from './intranetCard-CskI_nwG.mjs';

declare const cardVariants: (props?: ({
    variant?: "text" | "file" | "quick-access" | "media" | "caf" | "intranet-birthday" | "intranet-action" | "intranet-text" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
type CardVariant = "text" | "file" | "quick-access" | "media" | "caf" | "intranet-birthday" | "intranet-action" | "intranet-text";
type CardListType = "ul" | "ol";

interface CardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title">, VariantProps<typeof cardVariants> {
    /**
     * Permite renderizar como componente customizado usando o Radix Slot.
     */
    asChild?: boolean;
    /**
     * Alterna entre o modo textual com lista, modo de upload de arquivo, acesso rápido e mídia/vídeo.
     * Padrão: "text".
     */
    variant?: CardVariant;
    /** Imagem da miniatura do vídeo/mídia (URL ou componente). Caso não seja fornecida, exibe o fallback tracejado */
    image?: string | React.ReactNode;
    /** Texto alternativo para a imagem da miniatura */
    imageAlt?: string;
    /** Imagem ou URL da miniatura (alias compatível com a prop image) */
    thumbnail?: string | React.ReactNode;
    /** Texto exibido no fallback quando não houver imagem fornecida (padrão: "Miniatura do vídeo") */
    thumbnailText?: string;
    /** Ícone customizado no centro do fallback da miniatura */
    thumbnailIcon?: React.ReactNode;
    /** Indicador ou badge de status exibido no card de mídia (ex: "Em breve") */
    status?: string;
    /** Rota ou URL para onde o card direciona (ex: '/fale-conosco', '/cipa/atas', 'https://...') */
    route?: string;
    /** Link de destino alternativo (mesmo efeito que route) */
    href?: string;
    /** Ícone exibido no topo (utilizado principalmente na variante 'quick-access') */
    icon?: React.ReactNode;
    /** Identificador ou chave do ícone selecionado (evita vazamento de prop para o DOM) */
    selectedIcon?: string;
    /** Destino do link (ex: '_blank', '_self') */
    target?: string;
    /** Relação do link para segurança contra tabnabbing (ex: 'noopener noreferrer') */
    rel?: string;
    /** Texto principal em destaque (título) */
    title?: string;
    /** Subtexto descritivo explicativo */
    subtitle?: string;
    /** Alias descritivo para subtitle */
    description?: string;
    /** Lista opcional de textos/tópicos */
    items?: string[];
    /** Tipo de lista para os itens: 'ul' (marcadores) ou 'ol' (ordenada/numerada) */
    listType?: CardListType;
    /** Texto orientativo exibido na área de upload */
    uploadText?: string;
    /** Permite editar o texto de upload diretamente no card */
    editableUploadText?: boolean;
    /** Callback acionado quando o texto de upload for alterado pelo usuário */
    onUploadTextChange?: (newText: string) => void;
    /** Ícone customizado da área de upload */
    fileIcon?: React.ReactNode;
    /** Tipos de arquivos aceitos pelo input (ex: 'image/*', '.pdf', etc.) */
    accept?: string;
    /** Arquivo atualmente selecionado (ou URL de imagem para preview) */
    file?: File | string | null;
    /** Callback disparado quando um arquivo é selecionado ou removido */
    onFileSelect?: (file: File | null) => void;
    /** Cor de fundo customizada (hexadecimal '#...' ou variável CSS 'var(--...)') */
    backgroundColor?: string;
    /** Cor do texto customizada (hexadecimal '#...' ou variável CSS 'var(--...)') */
    textColor?: string;
    /** Raio de borda customizado (ex: '16px', '1rem', '9999px' ou número) */
    borderRadius?: string | number;
    /** Nome do servidor (usado em 'intranet-action') */
    name?: string;
    /** Departamento ou setor do servidor */
    department?: string;
    /** Avatar completo com foto ou iniciais */
    avatar?: IntranetCardAvatar;
    /** Iniciais do avatar */
    avatarInitials?: string;
    /** URL da foto do avatar */
    avatarSrc?: string;
    /** Cor do círculo de avatar */
    avatarColor?: string;
    /** Badge em destaque (ex: 'hoje') */
    badge?: string | boolean;
    /** Data em destaque (ex: '6 de Julho', '19 de Outubro' ou objeto Date) */
    date?: string | Date;
    /** Data de referência para checar se é hoje (padrão: new Date()) */
    referenceDate?: Date | string;
    /** Texto de felicitações ou status */
    felicitations?: string;
    /** Texto do botão de ação */
    buttonText?: string;
    /** Ícone do botão de ação */
    buttonIcon?: React.ReactNode;
    /** Callback ao clicar no botão de ação */
    onButtonClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
    /** Lista de itens para o modo 'intranet-text' */
    cardItems?: IntranetCardTextItem[];
    /** Texto de estado vazio para o modo 'intranet-text' */
    emptyText?: string;
}
declare const Card: React.ForwardRefExoticComponent<CardProps & React.RefAttributes<HTMLElement>>;

declare const tableVariants: (props?: ({
    variant?: "default" | "caf" | "striped" | "bordered" | null | undefined;
    density?: "default" | "compact" | "relaxed" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
type TableVariant = "default" | "striped" | "bordered" | "caf";
type TableFilterType = "checkbox" | "select" | "text";
interface TableFilterOption {
    label: string;
    value: any;
}
interface TableColumn<T = any> {
    /** Chave identificadora única da coluna */
    key?: string;
    /** Conteúdo ou texto do cabeçalho da coluna */
    header?: React.ReactNode;
    /** Define se o texto das células desta coluna será exibido em negrito */
    bold?: boolean;
    /** Alinhamento horizontal do conteúdo */
    align?: "left" | "center" | "right";
    /** Largura customizada da coluna (ex: '200px', '30%', 'auto') */
    width?: string | number;
    /** Renderizador personalizado para a célula */
    render?: (value: any, row: T, rowIndex: number, colIndex: number) => React.ReactNode;
    /** Define se a coluna deve agir como cabeçalho de linha (<th scope="row">) para leitores de tela */
    isRowHeader?: boolean;
    /** Indica se a coluna permite ordenação */
    sortable?: boolean;
    /** Direção atual da ordenação para o leitor de tela (aria-sort) */
    sortDirection?: "ascending" | "descending" | "none" | false;
    /** Ação disparada ao clicar para ordenar a coluna */
    onSort?: () => void;
    /** Rótulo acessível complementar para o botão de ordenação */
    sortAriaLabel?: string;
    /** Habilita menu dropdown de filtro no cabeçalho desta coluna */
    filterable?: boolean;
    /** Tipo de filtro exibido no dropdown: 'checkbox' (múltipla escolha), 'select' (única escolha) ou 'text' (busca textual) */
    filterType?: TableFilterType;
    /** Opções de valores para o filtro. Se omitido, é derivado automaticamente dos dados da tabela */
    filterOptions?: (string | TableFilterOption)[];
    /** Placeholder customizado para o campo de busca do filtro */
    filterPlaceholder?: string;
    /** Função personalizada de comparação para filtrar a linha */
    filterFn?: (rowValue: any, filterValue: any, row: T) => boolean;
}

interface TableProps extends React.HTMLAttributes<HTMLTableElement>, VariantProps<typeof tableVariants> {
    /**
     * Define quantas colunas vão existir na tabela.
     * Se fornecido em conjunto com headers/columns/data, ajusta ou restringe a quantidade exibida.
     */
    columnsCount?: number;
    /**
     * Define se o texto da primeira coluna vai ser em negrito ou não.
     * @default true
     */
    boldFirstColumn?: boolean;
    /**
     * @deprecated Utilize `boldFirstColumn` para alternar o negrito da primeira coluna.
     */
    boldColumns?: number[] | boolean[];
    /**
     * Títulos das colunas para o cabeçalho (modo declarativo simples).
     * Ex: `["Tema", "Descrição", "Acesso"]`
     */
    headers?: React.ReactNode[];
    /**
     * Configurações detalhadas de cada coluna (modo estruturado).
     */
    columns?: TableColumn[];
    /**
     * Define se o cabeçalho (<thead>) da tabela deve ser exibido.
     * Quando definido como `false`, oculta o cabeçalho mantendo a estrutura de colunas do corpo.
     * @default true
     */
    showHeader?: boolean;
    /**
     * Alias alternativo para `showHeader`.
     * @default true
     */
    hasHeader?: boolean;
    /**
     * Dados a serem exibidos no corpo da tabela (matriz de valores ou array de objetos).
     * Ex: `[["Cartaz do mês", "Cartazes já publicados...", "Em breve"], ...]`
     */
    data?: React.ReactNode[][] | Record<string, any>[];
    /** Habilita efeito hover nas linhas da tabela (padrão: true) */
    hoverable?: boolean;
    /**
     * Índice da coluna que servirá semanticamente como cabeçalho de linha (<th scope="row">).
     * Essencial para usuários de leitores de tela identificarem o contexto da linha ao navegar pelas colunas.
     */
    rowHeaderColIndex?: number;
    /** Mensagem ou componente exibido quando o array de dados estiver vazio */
    emptyMessage?: React.ReactNode;
    /** Indica se os dados da tabela estão em carregamento */
    isLoading?: boolean;
    /** Mensagem ou componente exibido durante o estado de carregamento */
    loadingMessage?: React.ReactNode;
    /** Rótulo acessível da região de rolagem horizontal (WCAG 2.1.1 e 4.1.2) */
    scrollableRegionLabel?: string;
    /**
     * Permite focar o container com a tecla Tab para possibilitar rolagem horizontal via teclado (padrão: true).
     */
    keyboardScrollable?: boolean;
    /** Atributos HTML adicionais para o container de rolagem externo */
    containerProps?: React.HTMLAttributes<HTMLDivElement>;
    /** Callback acionado ao interagir (clique ou Enter/Espaço) com uma linha */
    onRowClick?: (row: any, rowIndex: number) => void;
    /** Cor de fundo personalizada para o container (hexadecimal '#...' ou variável CSS 'var(--...)') */
    backgroundColor?: string;
    /** Cor de texto personalizada (hexadecimal '#...' ou variável CSS 'var(--...)') */
    textColor?: string;
    /** Raio de borda personalizado do container (ex: '16px', '1rem', '9999px' ou número) */
    borderRadius?: string | number;
    /**
     * Define o limite de itens exibidos por página na tabela.
     * Se a quantidade de itens atingir ou ultrapassar esse limite, a paginação é exibida automaticamente.
     */
    limit?: number;
    /**
     * Alias para `limit`. Define a quantidade de linhas por página.
     */
    pageSize?: number;
    /**
     * Página atual em modo controlado (iniciando em 1).
     */
    page?: number;
    /**
     * Página inicial padrão para modo não-controlado (padrão: 1).
     */
    defaultPage?: number;
    /**
     * Callback acionado ao alterar de página.
     */
    onPageChange?: (page: number) => void;
    /**
     * Quantidade total de registros para cálculo da paginação.
     * Por padrão, assume a quantidade de itens no array `data`.
     */
    totalItems?: number;
    /**
     * Força a exibição (true) ou ocultação (false) dos controles de paginação.
     * Se omitido, é exibido automaticamente caso o total de registros atinja ou supere o limite definido.
     */
    showPagination?: boolean;
    /**
     * Se verdadeiro, oculta os controles de paginação quando houver apenas 1 página.
     * @default false
     */
    hideOnSinglePage?: boolean;
    /**
     * Define se exibe a contagem informativa de itens (ex: "Mostrando 1 a 4 de 9 itens").
     * @default true
     */
    showPaginationInfo?: boolean;
    /**
     * Exibe botões para saltar diretamente para a primeira e última página.
     * @default false
     */
    showFirstLastButtons?: boolean;
    /**
     * Opções numéricas para o seletor de limite de itens por página (ex: [3, 5, 10]).
     */
    pageSizeOptions?: number[];
    /**
     * Callback acionado ao alterar o limite de itens por página pelo seletor.
     */
    onPageSizeChange?: (pageSize: number) => void;
    /**
     * Rótulo acessível da barra de navegação de páginas.
     * @default "Paginação da tabela"
     */
    paginationAriaLabel?: string;
    /**
     * Classes CSS complementares para a barra de paginação.
     */
    paginationClassName?: string;
    /**
     * Habilita menu dropdown de filtro no cabeçalho das colunas.
     * Se definido como true, torna todas as colunas filtráveis por padrão (salvo se a coluna definir `filterable: false`).
     */
    filterable?: boolean;
    /**
     * Valores dos filtros ativos por coluna (formato `{ [colunaKey]: valor }`).
     * Utilizado para controle externo do estado dos filtros.
     */
    filters?: Record<string, any>;
    /**
     * Filtros iniciais padrão para modo não-controlado.
     */
    defaultFilters?: Record<string, any>;
    /**
     * Callback acionado sempre que algum filtro de coluna é aplicado, alterado ou limpo.
     */
    onFilterChange?: (filters: Record<string, any>) => void;
}
declare const TableHeader: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLTableSectionElement> & React.RefAttributes<HTMLTableSectionElement>>;
declare const TableBody: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLTableSectionElement> & React.RefAttributes<HTMLTableSectionElement>>;
declare const TableFooter: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLTableSectionElement> & React.RefAttributes<HTMLTableSectionElement>>;
interface TableRowProps extends React.HTMLAttributes<HTMLTableRowElement> {
    hoverable?: boolean;
    isInteractive?: boolean;
    selected?: boolean;
}
declare const TableRow: React.ForwardRefExoticComponent<TableRowProps & React.RefAttributes<HTMLTableRowElement>>;
interface TableHeadProps extends React.ThHTMLAttributes<HTMLTableCellElement> {
    variant?: TableVariant | null;
    align?: "left" | "center" | "right";
    sortable?: boolean;
    sortDirection?: "ascending" | "descending" | "none" | false;
    onSort?: () => void;
    sortAriaLabel?: string;
    /** Habilita menu dropdown de filtro no cabeçalho */
    filterable?: boolean;
    /** Tipo de filtro exibido: 'checkbox' | 'select' | 'text' */
    filterType?: TableFilterType;
    /** Opções de valores para o filtro */
    filterOptions?: (string | TableFilterOption)[];
    /** Valor atualmente selecionado no filtro */
    filterValue?: any;
    /** Callback acionado ao alterar o valor do filtro */
    onFilterChange?: (value: any) => void;
    /** Placeholder customizado para o campo de texto/busca do filtro */
    filterPlaceholder?: string;
}
declare const TableHead: React.ForwardRefExoticComponent<TableHeadProps & React.RefAttributes<HTMLTableCellElement>>;
interface TableCellProps extends React.TdHTMLAttributes<HTMLTableCellElement> {
    bold?: boolean;
    align?: "left" | "center" | "right";
    as?: "td" | "th";
    scope?: "col" | "row" | "colgroup" | "rowgroup";
}
declare const TableCell: React.ForwardRefExoticComponent<TableCellProps & React.RefAttributes<HTMLTableCellElement>>;
interface TableCaptionProps extends React.HTMLAttributes<HTMLTableCaptionElement> {
    side?: "top" | "bottom";
    srOnly?: boolean;
}
declare const TableCaption: React.ForwardRefExoticComponent<TableCaptionProps & React.RefAttributes<HTMLTableCaptionElement>>;
interface TablePaginationProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: TableVariant | null;
    /** Página atual (1-indexada) */
    currentPage: number;
    /** Quantidade total de páginas */
    totalPages: number;
    /** Quantidade total de itens */
    totalItems?: number;
    /** Quantidade de itens exibidos por página */
    pageSize?: number;
    /** Callback acionado ao alterar de página */
    onPageChange: (page: number) => void;
    /** Define se exibe o texto resumo (ex: "Mostrando 1 a 4 de 9 itens") */
    showInfo?: boolean;
    /** Exibe botões para saltar para a primeira e última página */
    showFirstLast?: boolean;
    /** Opções numéricas para o seletor de quantidade de itens por página */
    pageSizeOptions?: number[];
    /** Callback acionado ao alterar o pageSize pelo seletor */
    onPageSizeChange?: (pageSize: number) => void;
    /** Rótulo acessível da região de paginação */
    ariaLabel?: string;
    /** Termo utilizado para nomear os itens no resumo (padrão: "itens") */
    itemLabel?: string;
}
declare const TablePagination: React.ForwardRefExoticComponent<TablePaginationProps & React.RefAttributes<HTMLDivElement>>;
declare const Table: React.ForwardRefExoticComponent<TableProps & React.RefAttributes<HTMLTableElement>>;

export { Card as C, Table as T, TableBody as b, TableCaption as c, TableCell as e, TableFooter as j, TableHead as k, TableHeader as m, TablePagination as n, TableRow as q, cardVariants as s, tableVariants as t };
export type { CardProps as a, TableCaptionProps as d, TableCellProps as f, TableColumn as g, TableFilterOption as h, TableFilterType as i, TableHeadProps as l, TablePaginationProps as o, TableProps as p, TableRowProps as r };
