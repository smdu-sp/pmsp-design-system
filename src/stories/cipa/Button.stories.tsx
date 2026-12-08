import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { ArrowRight, RotateCcw, Upload } from "lucide-react";
import { CipaButton, type CipaButtonProps } from "@/components/cipa";

const meta: Meta<CipaButtonProps> = {
  title: "CIPA/UI/Button",
  component: CipaButton,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Botão em formato pílula (`rounded-full`) utilizado nas ações principais da **CIPA SMUL**, com foco acessível (`focus-visible:ring-cipa`) e suporte a ícones.",
      },
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "inverse", "outline"],
      description: "Variante visual do botão CIPA",
    },
    title: {
      control: "text",
      description: "Texto exibido no botão",
    },
    disabled: {
      control: "boolean",
      description: "Desabilita a interação do botão",
    },
  },
  args: {
    title: "Ver Campanhas Anteriores",
    variant: "primary",
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<CipaButtonProps>;

export const Primary: Story = {
  args: {
    variant: "primary",
    title: "Ver Campanhas Anteriores",
    icon: <ArrowRight size={14} aria-hidden="true" />,
  },
};

export const Secondary: Story = {
  args: {
    variant: "secondary",
    title: "Restaurar cartaz padrão",
    icon: <RotateCcw size={13} aria-hidden="true" />,
  },
};

export const Inverse: Story = {
  parameters: {
    backgrounds: { default: "dark" },
  },
  decorators: [
    (Story) => (
      <div className="bg-cipa p-6 rounded-xl inline-flex">
        <Story />
      </div>
    ),
  ],
  args: {
    variant: "inverse",
    title: "Canal de denúncia e Acolhimento",
    icon: <ArrowRight size={14} aria-hidden="true" />,
  },
};

export const Outline: Story = {
  args: {
    variant: "outline",
    title: "Enviar novo cartaz",
    leftIcon: <Upload size={14} aria-hidden="true" />,
  },
};
