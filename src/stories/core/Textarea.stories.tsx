import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Textarea, type TextareaProps } from "@/components";

const meta: Meta<TextareaProps> = {
  title: "Core/Form/Textarea",
  component: Textarea,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Área de texto multilinha com suporte a validação (`isInvalid`) e contador dinâmico de caracteres (`showCount` + `maxLength`).",
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
  args: {
    placeholder: "Descreva as observações técnicas do despacho...",
    maxLength: 300,
    showCount: true,
    isInvalid: false,
  },
};

export default meta;
type Story = StoryObj<TextareaProps>;

export const Default: Story = {};

export const Invalid: Story = {
  args: {
    isInvalid: true,
    defaultValue: "Texto incompleto",
  },
};
