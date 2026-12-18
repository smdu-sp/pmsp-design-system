import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "storybook/test";
import { Modal, type ModalProps } from "@/components";
import { Button } from "@/components";

const meta: Meta<ModalProps> = {
  title: "Core/UI/Modal",
  component: Modal,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Janela de diálogo modal acessível com fechamento via tecla `Escape`, trava de scroll da página e rodapé de ações configurável.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<ModalProps>;

export const Interactive: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false);

    return (
      <>
        <Button onClick={() => setOpen(true)}>Abrir Modal</Button>
        <Modal
          isOpen={open}
          onClose={() => setOpen(false)}
          title="Confirmar tramitação"
          description="Revise os dados antes de encaminhar o processo para a próxima unidade."
          footer={
            <div className="flex justify-end gap-2">
              <Button variant="secondary" onClick={() => setOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={() => setOpen(false)}>Confirmar</Button>
            </div>
          }
        >
          <p className="text-sm text-slate-600 dark:text-slate-300">
            O processo SEI nº 6016.2026/0019283-4 será encaminhado para análise
            técnica na coordenadoria responsável.
          </p>
        </Modal>
      </>
    );
  },
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);

    await step("Abre o modal ao clicar no botão", async () => {
      await userEvent.click(
        canvas.getByRole("button", { name: "Abrir Modal" }),
      );
      await expect(
        await within(document.body).findByRole("dialog"),
      ).toBeInTheDocument();
    });

    await step("Fecha o modal com a tecla Escape", async () => {
      await userEvent.keyboard("{Escape}");
    });
  },
};
