import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Alert, type AlertProps } from "@/components";

const meta: Meta<AlertProps> = {
  title: "Core/Feedback/Alert",
  component: Alert,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Componente de alerta semântico (`role=\"status\"` / `role=\"alert\"`) para feedback informativo, de sucesso, aviso ou erro.",
      },
    },
  },
  args: {
    variant: "info",
    title: "Atenção ao Protocolo",
    children:
      "O processo selecionado requer anexação da certidão atualizada antes da conclusão.",
  },
};

export default meta;
type Story = StoryObj<AlertProps>;

export const Default: Story = {};

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-3 max-w-2xl">
      <Alert variant="info" title="Informativo">
        Comunicado geral disponível para consulta pela unidade.
      </Alert>
      <Alert variant="success" title="Sucesso">
        Despacho registrado e encaminhado com êxito.
      </Alert>
      <Alert variant="warning" title="Atenção">
        O prazo de resposta vence em 48 horas.
      </Alert>
      <Alert variant="destructive" title="Erro na validação">
        Não foi possível concluir o envio. Verifique os campos obrigatórios.
      </Alert>
    </div>
  ),
};

export const DismissibleWithAction: Story = {
  render: () => {
    const [visible, setVisible] = React.useState(true);
    if (!visible) {
      return (
        <button
          type="button"
          onClick={() => setVisible(true)}
          className="text-xs font-semibold text-smul underline cursor-pointer"
        >
          Exibir alerta novamente
        </button>
      );
    }
    return (
      <div className="max-w-2xl">
        <Alert
          variant="warning"
          title="Prazo próximo do vencimento"
          onClose={() => setVisible(false)}
          action={
            <a
              href="#revisar"
              className="text-xs font-bold underline whitespace-nowrap"
            >
              Revisar agora
            </a>
          }
        >
          O protocolo SEI nº 6016.2026/0019283-4 vence em 24 horas.
        </Alert>
      </div>
    );
  },
};
