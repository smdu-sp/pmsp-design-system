import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  CipaAccessibilityBar,
  type CipaAccessibilityBarProps,
} from "@/components/cipa";

const meta: Meta<CipaAccessibilityBarProps> = {
  title: "CIPA/Layout/AccessibilityBar",
  component: CipaAccessibilityBar,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Barra de acessibilidade do módulo **CIPA SMUL** com ajuste de tamanho da fonte (`85%` a `140%` com passos de 10%) e alternância de **Alto Contraste** (`.high-contrast`).",
      },
    },
  },
  args: {
    persistStorage: false,
  },
};

export default meta;
type Story = StoryObj<CipaAccessibilityBarProps>;

export const Default: Story = {};

export const WithPersistence: Story = {
  args: {
    persistStorage: true,
  },
};
