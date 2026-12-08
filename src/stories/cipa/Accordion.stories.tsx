import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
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
};
