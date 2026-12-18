import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "storybook/test";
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

export const Default: Story = {
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);

    await step("Aumenta o tamanho da fonte ao clicar em A+", async () => {
      const increaseBtn = canvas.getByRole("button", {
        name: "Aumentar fonte",
      });
      await userEvent.click(increaseBtn);
      await expect(canvas.getByText(/Fonte \(110%\)/i)).toBeInTheDocument();
      await expect(increaseBtn).toHaveAttribute("aria-pressed", "true");
    });

    await step("Restaura para 100% ao clicar em A", async () => {
      const resetBtn = canvas.getByRole("button", {
        name: /Tamanho padrão da fonte/i,
      });
      await userEvent.click(resetBtn);
      await expect(canvas.getByText(/Fonte \(100%\)/i)).toBeInTheDocument();
    });
  },
};

export const WithPersistence: Story = {
  args: {
    persistStorage: true,
  },
};
