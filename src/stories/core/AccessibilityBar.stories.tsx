import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  AccessibilityBar,
  type AccessibilityBarProps,
} from "@/components";

const meta: Meta<AccessibilityBarProps> = {
  title: "Core/Layout/AccessibilityBar",
  component: AccessibilityBar,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Barra de acessibilidade governamental (e-MAG) com atalhos de salto para conteúdo, menu, busca e rodapé, ajuste de tamanho de fonte e alternância de alto contraste.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<AccessibilityBarProps>;

export const Default: Story = {};
