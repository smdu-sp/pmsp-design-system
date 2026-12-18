import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Mail, Search } from "lucide-react";
import { FormField, Input, type InputProps } from "@/components";

const meta: Meta<InputProps> = {
  title: "Core/Form/Input",
  component: Input,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Campo de entrada de texto com suporte a ícones à esquerda/direita, estado de carregamento, validação (`isInvalid`) e composição com `FormField`.",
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
    placeholder: "Digite o número do processo SEI...",
    inputSize: "md",
    isInvalid: false,
    isLoading: false,
  },
};

export default meta;
type Story = StoryObj<InputProps>;

export const Default: Story = {};

export const WithIcons: Story = {
  args: {
    placeholder: "Buscar processo ou servidor...",
    leftIcon: <Search />,
  },
};

export const WithFormField: Story = {
  render: () => (
    <FormField
      label="E-mail institucional"
      required
      helperText="Utilize seu endereço @prefeitura.sp.gov.br"
    >
      <Input
        type="email"
        placeholder="nome.sobrenome@prefeitura.sp.gov.br"
        leftIcon={<Mail />}
      />
    </FormField>
  ),
};

export const InvalidState: Story = {
  render: () => (
    <FormField
      label="Protocolo SEI"
      required
      errorMessage="Informe um número de protocolo válido."
    >
      <Input isInvalid defaultValue="123" />
    </FormField>
  ),
};

export const LoadingAndDisabled: Story = {
  render: () => (
    <div className="space-y-4">
      <FormField label="Consultando cadastro...">
        <Input isLoading defaultValue="6016.2026/0019283-4" />
      </FormField>
      <FormField label="Campo somente leitura / desabilitado">
        <Input disabled defaultValue="SMUL — Unidade Central" />
      </FormField>
    </div>
  ),
};
