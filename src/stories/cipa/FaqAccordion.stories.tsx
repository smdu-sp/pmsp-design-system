import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  CipaFaqAccordion,
  CipaMotionProvider,
  type CipaFaqAccordionProps,
} from "@/components/cipa";
import { CIPA_SAMPLE_FAQ } from "@/utils/cipa/mockData";

const meta: Meta<CipaFaqAccordionProps> = {
  title: "CIPA/FaqAccordion",
  component: CipaFaqAccordion,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Acordeão animado (`framer-motion`) de Perguntas Frequentes (FAQ) da página de Informações da **CIPA SMUL**, com atributos `aria-expanded` e `aria-controls` e suporte a `prefers-reduced-motion`.",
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
type Story = StoryObj<CipaFaqAccordionProps>;

export const Default: Story = {};

export const AllCollapsed: Story = {
  args: {
    defaultOpenId: null,
  },
};
