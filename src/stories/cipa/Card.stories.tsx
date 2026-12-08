import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Mail, MessageCircle, ShieldAlert } from "lucide-react";
import { CipaCard, type CipaCardProps } from "@/components/cipa";
import { CIPA_OFFICIAL_EMAIL } from "@/utils/cipa/constants";

const meta: Meta<CipaCardProps> = {
  title: "CIPA/UI/Card",
  component: CipaCard,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Cards institucionais da **CIPA SMUL** extraídos diretamente das páginas do módulo: `info` (boxes explicativos com lista opcional), `quick-access` (acesso rápido), `contact` / `contact-highlight` (canais de atendimento), `topic` (cartão selecionável de informações) e `member` (cartão de integrante da equipe).",
      },
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: [
        "info",
        "quick-access",
        "contact",
        "contact-highlight",
        "topic",
        "member",
      ],
    },
  },
};

export default meta;
type Story = StoryObj<CipaCardProps>;

export const InfoBox: Story = {
  args: {
    variant: "info",
    title: "Qual é o objetivo da CIPA?",
    description: "Desenvolver atividades permanentes para:",
    list: [
      "Prevenção de acidentes de trabalho",
      "Prevenção de doenças profissionais",
      "Melhoria das condições e do clima de trabalho",
    ],
  },
};

export const QuickAccess: Story = {
  decorators: [
    (Story) => (
      <div className="max-w-xs">
        <Story />
      </div>
    ),
  ],
  args: {
    variant: "quick-access",
    title: "Quer falar com a gente?",
    description: "E-mails, caixas de recado e canal de acolhimento",
    icon: <MessageCircle size={18} aria-hidden="true" />,
    href: "/cipa/fale-conosco",
  },
};

export const ContactEmail: Story = {
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
  args: {
    variant: "contact",
    title: "E-mail oficial da CIPA",
    description: CIPA_OFFICIAL_EMAIL,
    href: `mailto:${CIPA_OFFICIAL_EMAIL}`,
    copyValue: CIPA_OFFICIAL_EMAIL,
    icon: <Mail className="w-5 h-5 text-cipa" aria-hidden="true" />,
  },
};

export const ContactHighlight: Story = {
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
  args: {
    variant: "contact-highlight",
    title: "Canal de Acolhimento e Denúncia",
    description:
      "Espaço seguro, sigiloso e acolhedor para relatar situações de assédio moral ou sexual no ambiente de trabalho.",
    href: `mailto:${CIPA_OFFICIAL_EMAIL}`,
    actionLabel: "Acionar canal de acolhimento",
    icon: <ShieldAlert className="w-5 h-5 text-white" aria-hidden="true" />,
  },
};

export const InteractiveTopic: Story = {
  render: () => {
    const [selected, setSelected] = React.useState(false);
    return (
      <div className="max-w-sm">
        <CipaCard
          variant="topic"
          title="Mapa de Risco e Vistorias"
          description="Identificação visual dos riscos físicos, químicos, biológicos, ergonômicos e de acidentes por andar."
          selected={selected}
          onClick={() => setSelected((prev) => !prev)}
        />
      </div>
    );
  },
};

export const TeamMember: Story = {
  decorators: [
    (Story) => (
      <div className="max-w-[180px]">
        <Story />
      </div>
    ),
  ],
  args: {
    variant: "member",
    title: "Ana Carolina Mendes",
    unit: "GAB / SMUL",
    role: "Presidente",
  },
};
