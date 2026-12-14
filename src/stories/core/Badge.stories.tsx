import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { CheckCircle2 } from "lucide-react";
import { Badge, type BadgeProps } from "@/components";

const meta: Meta<BadgeProps> = {
  title: "Core/UI/Badge",
  component: Badge,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Indicador compacto de status, categoria ou tag com suporte a ícone, formato pílula e botão de remoção.",
      },
    },
  },
  args: {
    children: "Em Análise",
    variant: "info",
    size: "md",
    pill: true,
  },
};

export default meta;
type Story = StoryObj<BadgeProps>;

export const Default: Story = {};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="default">Padrão</Badge>
      <Badge variant="info">Informativo</Badge>
      <Badge variant="success" icon={<CheckCircle2 className="h-3.5 w-3.5" />}>
        Aprovado
      </Badge>
      <Badge variant="warning">Pendente</Badge>
      <Badge variant="destructive">Indeferido</Badge>
      <Badge variant="outline" onRemove={() => {}}>
        Removível
      </Badge>
    </div>
  ),
};
