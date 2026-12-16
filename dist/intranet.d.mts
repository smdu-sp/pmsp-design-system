import * as React from 'react';
import { c as ButtonVariant } from './button-KkM4_cWt.mjs';
import { b as IntranetCardVariant, I as IntranetCardAvatar, a as IntranetCardTextItem } from './intranetCard-CskI_nwG.mjs';
import 'class-variance-authority/types';

interface IntranetCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
    /**
     * Define o tipo visual do card:
     * - "birthday": Card com avatar, identificação, data, contador/status e botão de ação ("Parabenizar").
     * - "text": Card com apenas títulos e textos (ex: "Comunicados recentes", "Próximos eventos", estado vazio).
     * Padrão: "birthday".
     */
    variant?: IntranetCardVariant;
    /** Título principal (no modo "birthday" é o nome da pessoa; no modo "text" é o título da seção, ex: 'Comunicados recentes') */
    title?: string;
    /** Nome da pessoa (alias específico para o modo "birthday" / aniversariante) */
    name?: string;
    /** Subtítulo descritivo ou departamento/setor (ex: 'Divisão de Gestão de Pessoas') */
    subtitle?: string;
    /** Departamento ou lotação do servidor (alias específico para o modo "birthday") */
    department?: string;
    /**
     * Configuração do avatar (foto ou círculo colorido com iniciais).
     * Pode ser um objeto com `{ initials, src, alt, color }` ou controlado via props individuais.
     */
    avatar?: IntranetCardAvatar;
    /** Iniciais exibidas no avatar (ex: 'MT', 'IC', 'SC') */
    avatarInitials?: string;
    /** URL da imagem do avatar */
    avatarSrc?: string;
    /** Cor de fundo personalizada para o círculo de iniciais */
    avatarColor?: string;
    /**
     * Tag/Badge destacada (ex: 'hoje').
     * A badge 'hoje' só fica visível se a data do aniversário for a mesma do dia atual do calendário!
     */
    badge?: string | boolean;
    /** Data do aniversário (ex: '6 de Julho', '19 de Outubro', '19/10' ou objeto Date) */
    date?: string | Date;
    /**
     * Data de referência para verificar se é hoje (padrão: data atual do sistema `new Date()`).
     * Permite simular ou testar datas específicas de calendário.
     */
    referenceDate?: Date | string;
    /** Texto informativo de felicitações ou status (ex: '2 felicitacoes', 'Seja o primeiro a parabenizar') */
    felicitations?: string;
    /** Alias para felicitations */
    status?: string;
    /** Texto exibido no botão de ação inferior (padrão: 'Parabenizar') */
    buttonText?: string;
    /** Ícone opcional exibido no botão de ação */
    buttonIcon?: React.ReactNode;
    /** Variante visual do botão (padrão: 'intranet-primary') */
    buttonVariant?: ButtonVariant;
    /** Desabilita o botão de ação */
    buttonDisabled?: boolean;
    /** Callback disparado ao clicar no botão de ação */
    onButtonClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
    /** Lista de itens textuais com título e data */
    items?: IntranetCardTextItem[];
    /** Mensagem exibida caso a lista de itens esteja vazia ou quando for um card informativo único (ex: 'Nenhum aniversário hoje.') */
    emptyText?: string;
    /** Parágrafo descritivo textual opcional */
    description?: string;
    /** Raio de borda personalizado (ex: '16px' ou número) */
    borderRadius?: string | number;
    /** Cor de fundo personalizada */
    backgroundColor?: string;
}
/**
 * Componente **IntranetCard** para a **SMUL Intranet (Secretaria Municipal de Urbanismo e Licenciamento)**.
 *
 * Suporta duas variantes principais baseadas no modelo visual de referência:
 * 1. **Variante com Botão (`variant="action"` ou `"birthday"`)**:
 *    - Avatar em círculo com foto ou iniciais em cores temáticas institucionais (`MT`, `IC`, `SC`).
 *    - Nome em destaque com badge opcional (ex: `"hoje"` em verde/teal) e departamento em múltiplas linhas.
 *    - Bloco informativo com data (ex: `"6 de Julho"`) e número de felicitações (`"2 felicitacoes"` / `"Seja o primeiro a parabenizar"`).
 *    - Botão de ação em destaque inferior (`"Parabenizar"`) em azul institucional (`#0b3299`).
 *
 * 2. **Variante com Apenas Textos (`variant="text"` ou `"notice"`)**:
 *    - Título da seção (ex: `"Comunicados recentes"` ou `"Próximos eventos"`).
 *    - Lista de tópicos com título em negrito e datas correspondentes (`"05 jul"`, `"01 jul"`).
 *    - Suporte a itens clicáveis ou estado vazio (`"Nenhum aniversário hoje."`).
 */
declare const IntranetCard: React.ForwardRefExoticComponent<IntranetCardProps & React.RefAttributes<HTMLElement>>;

interface IntranetNotification {
    /** Identificador único da notificação */
    id: string;
    /** Conteúdo textual ou JSX da notificação */
    message: React.ReactNode;
    /** Tempo relativo ou data exibida (ex: 'há 20 min', 'há 2h', 'ontem') */
    time: string;
    /** Indicador de notificação já lida */
    read?: boolean;
    /** Cor do ponto identificador à esquerda ('pink' | 'blue' | 'gray' | 'green') */
    dotColor?: "pink" | "blue" | "gray" | "green";
    /** Rota ou URL externa se a notificação redirecionar para um link */
    href?: string;
    /** Ação customizada ao clicar na notificação */
    onClick?: () => void;
}
type IntranetTheme = "light" | "dark" | "system";
interface IntranetThemeOption {
    id: IntranetTheme;
    label: string;
}
interface IntranetUser {
    /** Nome principal do usuário (ex: 'Voce' ou 'Maria Silva') */
    name: string;
    /** Cargo ou função exibida abaixo do nome (ex: 'Analista de Sistemas - TI') */
    role: string;
    /** E-mail corporativo exibido no card de perfil */
    email: string;
    /** Iniciais para o avatar circular (ex: 'VV') */
    initials?: string;
    /** URL de imagem personalizada para o avatar */
    avatarUrl?: string;
    /** Cor de fundo hexadecimal ou classe para o círculo do avatar */
    avatarBg?: string;
}
interface IntranetUserMenuItem {
    id: string;
    label: string;
    icon?: React.ReactNode;
    href?: string;
    onClick?: () => void;
    danger?: boolean;
}
type IntranetDropdownType = "notifications" | "theme" | "profile" | null;
/**
 * Notificações padrão fiéis ao modelo do print da SMUL Intranet.
 */
declare const INTRANET_DEFAULT_NOTIFICATIONS: IntranetNotification[];
/**
 * Opções padrão de tema disponíveis no dropdown de tema.
 */
declare const INTRANET_THEME_OPTIONS: IntranetThemeOption[];
/**
 * Dados padrão de usuário autenticado exibido no header.
 */
declare const INTRANET_DEFAULT_USER: IntranetUser;

interface IntranetHeaderProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSelect"> {
    /** Logo customizado ou elemento exibido à esquerda */
    logo?: React.ReactNode;
    /** Título principal exibido ao lado do logo (padrão: 'SMUL Intranet') */
    title?: string;
    /** Subtítulo institucional (padrão: 'Urbanismo e Licenciamento') */
    subtitle?: string;
    /** Placeholder do campo de busca (padrão: 'Buscar pessoas, comunicados, posts...') */
    searchPlaceholder?: string;
    /** Valor de busca controlado */
    searchValue?: string;
    /** Callback acionado ao alterar o termo de busca */
    onSearchChange?: (value: string) => void;
    /** Callback acionado ao submeter a busca */
    onSearchSubmit?: (query: string) => void;
    /** Lista de notificações exibidas no dropdown */
    notifications?: IntranetNotification[];
    /** Contagem explícita de notificações não lidas (calculado automaticamente se omitido) */
    unreadCount?: number;
    /** Callback acionado ao clicar em 'Marcar como lidas' */
    onMarkAllAsRead?: () => void;
    /** Callback acionado ao clicar em uma notificação individual */
    onNotificationClick?: (notification: IntranetNotification) => void;
    /** Tema ativo ('light' | 'dark' | 'system') */
    theme?: IntranetTheme;
    /** Opções de tema disponíveis */
    themeOptions?: IntranetThemeOption[];
    /** Callback acionado ao alterar o tema */
    onThemeChange?: (theme: IntranetTheme) => void;
    /** Dados do usuário logado exibido no perfil e dropdown */
    user?: IntranetUser;
    /** Itens de menu do dropdown de perfil */
    userMenuItems?: IntranetUserMenuItem[];
    /** Dropdown inicialmente aberto em modo controlado/storybook ('notifications' | 'theme' | 'profile' | null) */
    defaultOpenDropdown?: IntranetDropdownType;
    /** Callback acionado ao alterar o dropdown aberto */
    onDropdownChange?: (dropdown: IntranetDropdownType) => void;
    /** Ocultar a barra de busca central */
    hideSearch?: boolean;
}
/**
 * Componente Header da **SMUL Intranet (Secretaria Municipal de Urbanismo e Licenciamento)**.
 *
 * Apresenta:
 * - Identidade visual com logo azul, título "SMUL Intranet" e subtítulo institucional.
 * - Campo central arredondado de busca rápida para pessoas, comunicados e posts.
 * - Três menus dropdown independentes à direita:
 *   1. **Notificações**: Lista de alertas com indicadores coloridos (rosa/azul/cinza), horário relativo e botão "Marcar como lidas".
 *   2. **Tema**: Seletor rápido de aparência (Claro, Escuro, Sistema).
 *   3. **Perfil**: Card com avatar com iniciais ('VV'), e-mail institucional e link "Meu perfil".
 */
declare const IntranetHeader: React.ForwardRefExoticComponent<IntranetHeaderProps & React.RefAttributes<HTMLElement>>;

interface IntranetSidebarItem {
    id: string;
    label: string;
    icon?: React.ReactNode;
    href?: string;
    badge?: string | number;
    disabled?: boolean;
}
declare const INTRANET_DEFAULT_SIDEBAR_ITEMS: IntranetSidebarItem[];
/**
 * Retorna as classes do container principal do IntranetSidebar.
 */
declare function getIntranetSidebarContainerClass(className?: string): string;
/**
 * Retorna as classes para um item individual da lista de navegação.
 */
declare function getIntranetSidebarItemClass(isActive: boolean, disabled?: boolean): string;
/**
 * Retorna as classes para o card inferior de suporte técnico.
 */
declare function getIntranetSupportCardClass(className?: string): string;

interface IntranetSidebarProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSelect"> {
    /** Itens da lista de navegação do menu */
    items?: IntranetSidebarItem[];
    /** ID do item atualmente selecionado/ativo (modo controlado) */
    activeItemId?: string;
    /** ID do item selecionado por padrão (modo não controlado, padrão: 'inicio') */
    defaultActiveItemId?: string;
    /** Callback disparado ao selecionar um item de navegação */
    onItemSelect?: (item: IntranetSidebarItem) => void;
    /** Título da seção de navegação (padrão: 'NAVEGACAO') */
    sectionTitle?: string;
    /** Exibir card inferior de suporte técnico (padrão: true) */
    showSupportCard?: boolean;
    /** Título do card de suporte técnico (padrão: 'Suporte tecnico') */
    supportTitle?: string;
    /** Primeira linha descritiva do card de suporte (padrão: 'Precisa de ajuda com sistemas ou equipamentos?') */
    supportDescription1?: string;
    /** Segunda linha descritiva do card de suporte (padrão: 'Abra um chamado para receber atendimento da equipe responsavel.') */
    supportDescription2?: string;
    /** Texto do botão de ação de suporte (padrão: 'Abrir chamado') */
    supportButtonText?: string;
    /** Ícone exibido no título do card de suporte (padrão: LifeBuoy azul) */
    supportIcon?: React.ReactNode;
    /** Callback acionado ao clicar no botão de abrir chamado */
    onSupportClick?: () => void;
}
/**
 * Componente Sidebar da **SMUL Intranet (Secretaria Municipal de Urbanismo e Licenciamento)**.
 *
 * Apresenta:
 * - Seção superior **NAVEGACAO** com lista de itens interativos (Inicio, Aniversários, Comunicados, Diretório, Eventos, Meu perfil).
 * - Destaque visual refinado para o item ativo em azul institucional (`#0b3299`) com fundo azul suave (`#f0f4ff`).
 * - Card inferior integrado **Suporte técnico** com ícone de boia, textos de orientação e botão de ação *"Abrir chamado"*.
 */
declare const IntranetSidebar: React.ForwardRefExoticComponent<IntranetSidebarProps & React.RefAttributes<HTMLElement>>;

interface IntranetPostAuthor {
    /** Nome do autor ou coordenadoria que publicou o post */
    name: string;
    /** Iniciais para o avatar colorido (ex: 'CC', 'SMUL') */
    initials?: string;
    /** URL da foto de perfil do autor */
    avatarSrc?: string;
    /** Cor de fundo para o avatar com iniciais */
    avatarColor?: string;
    /** Subtítulo com departamento e tempo relativo (ex: 'Comunicacao SMUL - ha 1h') */
    subtitle?: string;
    /** Tag ou categoria do post exibida ao lado do nome (ex: 'comunicado', 'aviso', 'evento') */
    tag?: string;
}
interface IntranetPostComment {
    /** Identificador único do comentário */
    id: string;
    /** Nome do autor do comentário */
    authorName: string;
    /** Iniciais para o avatar do autor do comentário */
    authorInitials?: string;
    /** URL da foto de perfil do autor do comentário */
    authorAvatar?: string;
    /** Cor de fundo do avatar de iniciais */
    authorColor?: string;
    /** Conteúdo textual do comentário */
    content: string;
    /** Tempo relativo de envio (ex: 'Agora', 'ha 10min') */
    createdAt?: string;
}
interface IntranetPostCurrentUser {
    name: string;
    initials?: string;
    avatarSrc?: string;
    avatarColor?: string;
}
/**
 * Usuário autenticado padrão da Intranet (compatível com IntranetHeader).
 */
declare const INTRANET_DEFAULT_CURRENT_USER: IntranetPostCurrentUser;
/**
 * Comentários padrão fiéis ao modelo da foto.
 */
declare const INTRANET_DEFAULT_POST_COMMENTS: IntranetPostComment[];
interface IntranetPostSampleData {
    author: IntranetPostAuthor;
    content: string;
    image?: string;
    imageAlt?: string;
    likesCount: number;
    comments: IntranetPostComment[];
}
/**
 * Dados padrão da postagem fiéis à foto de referência da SMUL Intranet.
 */
declare const INTRANET_SAMPLE_POST: IntranetPostSampleData;

interface IntranetPostProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
    /** Dados do autor ou entidade que realizou a publicação */
    author?: IntranetPostAuthor;
    /** Nome do autor (alias caso não queira passar o objeto author completo) */
    authorName?: string;
    /** Subtítulo do autor com setor e tempo (ex: 'Comunicacao SMUL - ha 1h') */
    authorSubtitle?: string;
    /** Tag da publicação (ex: 'comunicado') */
    authorTag?: string;
    /** Iniciais do autor */
    authorInitials?: string;
    /** Cor de fundo do avatar do autor */
    authorColor?: string;
    /** URL da foto de perfil do autor */
    authorAvatar?: string;
    /** Texto principal da publicação */
    content?: string;
    /** Imagem / Banner ilustrativo do post */
    image?: string;
    /** Texto alternativo da imagem */
    imageAlt?: string;
    /** Número inicial ou atual de curtidas */
    likesCount?: number;
    /** Estado de curtida do usuário atual (modo controlado) */
    isLiked?: boolean;
    /** Callback acionado ao curtir / descurtir a postagem */
    onLikeToggle?: (liked: boolean, newCount: number) => void;
    /** Lista de comentários da postagem */
    comments?: IntranetPostComment[];
    /** Callback disparado ao submeter um novo comentário */
    onCommentSubmit?: (newComment: IntranetPostComment) => void;
    /** Dados do usuário logado que realiza comentários */
    currentUser?: IntranetPostCurrentUser;
    /** Placeholder do campo de comentário */
    commentPlaceholder?: string;
    /** Callback ao clicar em compartilhar */
    onShare?: () => void;
    /** Permite esconder a caixa de comentários */
    showComments?: boolean;
}
/**
 * Componente padrão de **Postagem da SMUL Intranet**.
 *
 * Características:
 * - **Cabeçalho Institucional**: Avatar colorido com iniciais ou foto, nome da coordenadoria/autor, tag em destaque (ex: `"comunicado"`) e tempo relativo.
 * - **Conteúdo & Mídia**: Texto fluido da notícia e banner visual integrado com cantos arredondados.
 * - **Barra de Interações**: Contadores táteis e reativos de **curtidas** (com animação de coração preenchido) e **comentários**.
 * - **Recepção de Comentários**: Área completa com lista de comentários e input interativo que adiciona novos comentários em tempo real e atualiza a contagem automaticamente.
 */
declare const IntranetPost: React.ForwardRefExoticComponent<IntranetPostProps & React.RefAttributes<HTMLElement>>;

interface IntranetEventCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
    /** Dia do evento (ex: '08' ou 8) */
    day?: string | number;
    /** Mês do evento (ex: 'JUL', 'AGO') */
    month?: string;
    /** Objeto Date ou string de data para cálculo automático de dia e mês */
    date?: Date | string;
    /** Categoria temática exibida acima do título (padrão: 'Evento') */
    category?: string;
    /** Ícone personalizado para a categoria (padrão: Lucide Calendar) */
    categoryIcon?: React.ReactNode;
    /** Título principal do evento (ex: 'Reuniao geral SMUL') */
    title?: string;
    /** Descrição completa ou detalhes do evento */
    description?: string;
    /** Local do evento (ex: 'Auditorio principal') */
    location?: string;
    /** Horário do evento (ex: '10h') */
    time?: string;
    /** Detalhes complementares para composição automática da descrição */
    details?: string;
    /** Badge opcional de status no canto superior direito (ex: 'Online', 'Hoje', 'Confirmado') */
    badge?: string;
    /** Cor de fundo personalizada para o bloco de data (padrão: '#0b3299') */
    dateBadgeColor?: string;
    /** Link de destino se o card for clicável */
    href?: string;
    /** Define onde abrir o link vinculado (ex: '_blank' para abrir em nova janela/aba) */
    target?: string;
    /** Atributo rel para segurança ao usar target='_blank' (padrão automático: 'noopener noreferrer') */
    rel?: string;
    /** Ação ou botão extra renderizado no cabeçalho */
    action?: React.ReactNode;
}
/**
 * Componente padrão de **Card de Eventos da SMUL Intranet**.
 *
 * Características:
 * - **Bloco de Data Destacado**: Quadrado azul institucional com dia (`08`) e mês (`JUL`) em contraste branco.
 * - **Linha de Categoria**: Ícone de calendário e identificador da categoria (*"Evento"*, *"Reunião"*, etc.).
 * - **Título em Destaque**: Tipografia sóbria e em negrito (*"Reuniao geral SMUL"*).
 * - **Detalhes & Local**: Linha descritiva informando auditório, horário e pauta do encontro.
 * - **Suporte Interativo**: Pode se comportar como link (`href`) ou botão (`onClick`) com microinterações suaves.
 */
declare const IntranetEventCard: React.ForwardRefExoticComponent<IntranetEventCardProps & React.RefAttributes<HTMLElement>>;

export { ButtonVariant, INTRANET_DEFAULT_CURRENT_USER, INTRANET_DEFAULT_NOTIFICATIONS, INTRANET_DEFAULT_POST_COMMENTS, INTRANET_DEFAULT_SIDEBAR_ITEMS, INTRANET_DEFAULT_USER, INTRANET_SAMPLE_POST, INTRANET_THEME_OPTIONS, IntranetCard, IntranetCardAvatar, IntranetCardTextItem, IntranetCardVariant, IntranetEventCard, IntranetHeader, IntranetPost, IntranetSidebar, getIntranetSidebarContainerClass, getIntranetSidebarItemClass, getIntranetSupportCardClass };
export type { IntranetCardProps, IntranetDropdownType, IntranetEventCardProps, IntranetHeaderProps, IntranetNotification, IntranetPostAuthor, IntranetPostComment, IntranetPostCurrentUser, IntranetPostProps, IntranetSidebarItem, IntranetSidebarProps, IntranetTheme, IntranetThemeOption, IntranetUser, IntranetUserMenuItem };
