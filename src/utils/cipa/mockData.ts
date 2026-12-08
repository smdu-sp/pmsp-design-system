import type { CampaignItem, CipaFaqItem, CipaPerson } from "./types";

export const CIPA_SAMPLE_CAMPAIGNS: CampaignItem[] = [
  {
    id: "30-9-2026",
    folderName: "30-9-2026",
    day: 30,
    monthNumber: 9,
    month: "Setembro",
    year: "2026",
    dateFormatted: "30/09/2026",
    dateLabel: "30 de Setembro",
    tag: "Segurança Elétrica",
    title: "Segurança Elétrica — Prevenção de Riscos Elétricos",
    description:
      "Cuidados essenciais ao desligar equipamentos, manusear tomadas pelo plug, evitar sobrecarga em extensões e respeitar pontos exclusivos de ventiladores.",
    images: [
      {
        desktopSrc: "/cipa/campanhas/30-9-2026/1.png",
        caption:
          "Cartaz 1 — Desligar equipamentos não utilizados e retirar da tomada sempre pelo plug",
        accessibleText:
          "Aqui na SMUL tem CIPA — Segurança Elétrica. Desligar equipamentos não utilizados e retirar da tomada sempre puxando pelo plug.",
      },
      {
        desktopSrc: "/cipa/campanhas/30-9-2026/2.png",
        caption:
          "Cartaz 2 — Cuidados com mãos molhadas, sobrecarga de extensões e tomadas de ventiladores",
        accessibleText:
          "Segurança Elétrica — Nunca manusear tomadas com as mãos molhadas e evite sobrecarga em extensões e benjamins.",
      },
    ],
  },
  {
    id: "9-9-2026",
    folderName: "9-9-2026",
    day: 9,
    monthNumber: 9,
    month: "Setembro",
    year: "2026",
    dateFormatted: "09/09/2026",
    dateLabel: "09 de Setembro",
    tag: "Prevenção de Acidentes",
    title: "Prevenção de Quedas e Acidentes em Ambientes de Escritório",
    description:
      "Orientações sobre fatores ambientais, físicos, humanos e organizacionais para evitar quedas, tropeços e escorregões no dia a dia.",
    images: [
      {
        desktopSrc: "/cipa/campanhas/9-9-2026/1.jpg",
        caption:
          "Cartaz 1 — Causas de acidentes de trabalho em ambientes de escritório",
        accessibleText:
          "Os acidentes de trabalho em ambientes de escritório decorrem de condições ambientais inseguras, falhas comportamentais e falhas organizacionais.",
      },
      {
        desktopSrc: "/cipa/campanhas/9-9-2026/2.jpg",
        caption:
          "Cartaz 2 — Fatores ambientais e físicos: fios e cabos expostos",
        accessibleText:
          "Fios e cabos expostos nos locais de trabalho ou passagem podem causar tropeços e quedas. Mantenha-os organizados e protegidos.",
      },
    ],
  },
];

export const CIPA_SAMPLE_FAQ: CipaFaqItem[] = [
  {
    id: 1,
    question: "Como entrar em contato com a CIPA SMUL de forma sigilosa?",
    answer:
      "Você pode enviar mensagem para o e-mail oficial cipasmul@prefeitura.sp.gov.br ou depositar seu recado anônimo nas caixas físicas disponíveis nos andares do edifício.",
  },
  {
    id: 2,
    question: "O que fazer em caso de acidente de trabalho ou trajeto?",
    answer:
      "Procure atendimento médico imediato, comunique a chefia e acione a equipe de Gestão de Pessoas para abertura da Comunicação de Acidente de Trabalho (CAT). A CIPA também acompanha e apoia a investigação preventiva.",
  },
  {
    id: 3,
    question: "Como sugerir novos temas para campanhas ou palestras?",
    answer:
      "Qualquer servidora ou servidor pode propor pautas de segurança, saúde, ergonomia ou combate ao assédio diretamente pelo canal Fale Conosco ou com qualquer integrante da gestão atual.",
  },
];

export const CIPA_SAMPLE_TEAM: CipaPerson[] = [
  {
    id: 1,
    name: "Ana Carolina Mendes",
    role: "Presidente",
    unit: "GAB / SMUL",
    department: "GT Comunicação e Eventos",
  },
  {
    id: 2,
    name: "Roberto Almeida Silva",
    role: "Vice-Presidente",
    unit: "CAF / SMUL",
    department: "GT Mapa de Risco e Vistorias",
  },
  {
    id: 3,
    name: "Fernanda Oliveira Costa",
    role: "Secretária",
    unit: "ATIC / SMUL",
    department: "GT Combate ao Assédio",
  },
  {
    id: 4,
    name: "Lucas Pereira Santos",
    role: "—",
    unit: "CASE / SMUL",
    department: "GT Saúde e Ergonomia",
  },
];
