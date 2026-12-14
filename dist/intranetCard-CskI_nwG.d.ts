type IntranetCardVariant = "birthday" | "text";
interface IntranetCardAvatar {
    /** Iniciais para exibição no círculo quando não houver foto (ex: 'MT', 'IC') */
    initials?: string;
    /** URL da imagem do avatar */
    src?: string;
    /** Texto alternativo para acessibilidade */
    alt?: string;
    /** Cor de fundo personalizada para o avatar com iniciais (ex: '#b57a18', '#db2777', '#7c3aed') */
    color?: string;
}
interface IntranetCardTextItem {
    /** Identificador único do item */
    id?: string;
    /** Título principal ou chamada da notícia/comunicado */
    title: string;
    /** Data ou carimbo temporal (ex: '05 jul', '10 out') */
    date?: string;
    /** Descrição ou resumo complementar */
    subtitle?: string;
    /** URL de destino se o item for um link */
    href?: string;
    /** Callback acionado ao clicar no item */
    onClick?: () => void;
}

export type { IntranetCardAvatar as I, IntranetCardTextItem as a, IntranetCardVariant as b };
