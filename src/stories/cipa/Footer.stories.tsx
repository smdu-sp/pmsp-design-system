import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { CipaFooter, type CipaFooterProps } from "@/components/cipa";

const meta: Meta<CipaFooterProps> = {
  title: "CIPA/Layout/Footer",
  component: CipaFooter,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Rodapé institucional da **CIPA SMUL** com identificação da secretaria, e-mail oficial (`mailto:`) e atalho para os canais de atendimento.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<CipaFooterProps>;

export const Default: Story = {};
