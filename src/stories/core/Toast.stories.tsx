import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { ToastProvider, useToast } from "@/components";
import { Button } from "@/components";

function ToastDemoButtons() {
  const { toast } = useToast();

  return (
    <div className="flex flex-wrap gap-2">
      <Button
        size="sm"
        onClick={() =>
          toast({
            title: "Despacho salvo",
            description: "Documento protocolado com sucesso no sistema.",
            variant: "success",
          })
        }
      >
        Toast Sucesso
      </Button>
      <Button
        size="sm"
        variant="secondary"
        onClick={() =>
          toast({
            title: "Atenção",
            description: "Revise os anexos obrigatórios antes de enviar.",
            variant: "warning",
          })
        }
      >
        Toast Aviso
      </Button>
      <Button
        size="sm"
        variant="secondary"
        onClick={() =>
          toast({
            title: "Falha ao enviar",
            description: "Tente novamente em alguns instantes.",
            variant: "destructive",
          })
        }
      >
        Toast Erro
      </Button>
    </div>
  );
}

const meta: Meta<typeof ToastProvider> = {
  title: "Core/Feedback/Toast",
  component: ToastProvider,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Sistema nativo de notificações temporárias via `ToastProvider` e hook `useToast`.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof ToastProvider>;

export const Interactive: Story = {
  render: () => (
    <ToastProvider>
      <ToastDemoButtons />
    </ToastProvider>
  ),
};
