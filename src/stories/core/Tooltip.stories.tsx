import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Tooltip, type TooltipProps } from "@/components";
import { Button } from "@/components";

const meta: Meta<TooltipProps> = {
  title: "Core/UI/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Dica flutuante acessível (`role=\"tooltip\"`, `aria-describedby`) ativada por hover e foco de teclado.",
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="p-12 flex items-center justify-center">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<TooltipProps>;

export const Top: Story = {
  render: () => (
    <Tooltip content="Exportar relatório em formato PDF" position="top">
      <Button variant="secondary">Passe o mouse ou foque</Button>
    </Tooltip>
  ),
};

export const Positions: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Tooltip content="Tooltip acima" position="top">
        <Button size="sm" variant="secondary">Top</Button>
      </Tooltip>
      <Tooltip content="Tooltip abaixo" position="bottom">
        <Button size="sm" variant="secondary">Bottom</Button>
      </Tooltip>
      <Tooltip content="Tooltip à esquerda" position="left">
        <Button size="sm" variant="secondary">Left</Button>
      </Tooltip>
      <Tooltip content="Tooltip à direita" position="right">
        <Button size="sm" variant="secondary">Right</Button>
      </Tooltip>
    </div>
  ),
};
