import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Toaster, toast } from "sonner";
import { CipaVideoCard, type CipaVideoCardProps } from "@/components/cipa";

const meta: Meta<CipaVideoCardProps> = {
  title: "CIPA/UI/VideoCard",
  component: CipaVideoCard,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Cartão audiovisual 16:9 da **CIPA SMUL** com selo de acessibilidade em legendas (`CC`), duração, categoria, status (`Disponível` ou `Em breve`) e suporte completo a navegação via teclado (`Enter` / `Espaço`).",
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Toaster richColors position="bottom-right" />
        <Story />
      </div>
    ),
  ],
  args: {
    id: 1,
    title: "Ergonomia no Escritório: Ajustes Simples para o Dia a Dia",
    description:
      "Orientações práticas sobre postura, altura do monitor, pausas ativas e iluminação adequada.",
    category: "Saúde e Ergonomia",
    duration: "04:30",
    status: "Disponível",
    hasCaptions: true,
    onSelect: () => toast.info("Abrindo prévia do vídeo selecionado."),
  },
};

export default meta;
type Story = StoryObj<CipaVideoCardProps>;

export const Available: Story = {};

export const ComingSoon: Story = {
  args: {
    id: 2,
    title: "Prevenção e Combate ao Assédio no Serviço Público",
    description:
      "Como identificar situações de assédio moral ou sexual e quais canais oficiais de acolhimento acionar.",
    category: "Combate ao Assédio",
    duration: "06:15",
    status: "Em breve",
    hasCaptions: true,
  },
};
