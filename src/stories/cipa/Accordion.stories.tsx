import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "storybook/test";
import {
  CipaAccordion,
  CipaMotionProvider,
  type CipaAccordionProps,
} from "@/components/cipa";
import { CIPA_SAMPLE_FAQ } from "@/utils/cipa/mockData";

const meta: Meta<CipaAccordionProps> = {
  title: "CIPA/UI/Accordion",
  component: CipaAccordion,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Acordeão animado (`framer-motion`) utilizado para Perguntas Frequentes (FAQ) e listas expansíveis da **CIPA SMUL**, com atributos `aria-expanded` e `aria-controls` e suporte a `prefers-reduced-motion`.",
      },
    },
  },
  decorators: [
    (Story) => (
      <CipaMotionProvider>
        <div className="max-w-3xl">
          <Story />
        </div>
      </CipaMotionProvider>
    ),
  ],
  args: {
    items: CIPA_SAMPLE_FAQ,
  },
};

export default meta;
type Story = StoryObj<CipaAccordionProps>;

export const Default: Story = {};

export const AllCollapsed: Story = {
  args: {
    defaultOpenId: null,
  },
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    const firstQuestion = canvas.getByRole("button", {
      name: CIPA_SAMPLE_FAQ[0].question,
    });

    await step("Inicia recolhido com aria-expanded=false", async () => {
      await expect(firstQuestion).toHaveAttribute("aria-expanded", "false");
    });

    await step("Expande ao clicar e atualiza aria-expanded=true", async () => {
      await userEvent.click(firstQuestion);
      await expect(firstQuestion).toHaveAttribute("aria-expanded", "true");
    });
  },
};
