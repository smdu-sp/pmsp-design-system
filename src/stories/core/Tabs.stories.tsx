import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "storybook/test";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  type TabsProps,
} from "@/components";

const meta: Meta<TabsProps> = {
  title: "Core/UI/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Navegação por abas acessível com suporte a orientação horizontal e vertical, modo controlado e não controlado.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<TabsProps>;

export const Horizontal: Story = {
  render: () => (
    <Tabs defaultValue="geral" className="max-w-xl">
      <TabsList>
        <TabsTrigger value="geral">Dados Gerais</TabsTrigger>
        <TabsTrigger value="documentos">Documentos</TabsTrigger>
        <TabsTrigger value="historico">Histórico</TabsTrigger>
      </TabsList>
      <TabsContent value="geral">
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Informações principais do protocolo administrativo e unidade responsável.
        </p>
      </TabsContent>
      <TabsContent value="documentos">
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Lista de anexos, plantas e certidões vinculadas ao processo.
        </p>
      </TabsContent>
      <TabsContent value="historico">
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Registro cronológico de despachos e tramitações.
        </p>
      </TabsContent>
    </Tabs>
  ),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);

    await step("Troca para a aba Documentos ao clicar", async () => {
      const docsTab = canvas.getByRole("tab", { name: "Documentos" });
      await userEvent.click(docsTab);
      await expect(docsTab).toHaveAttribute("aria-selected", "true");
      await expect(
        canvas.getByText(/Lista de anexos, plantas e certidões/i),
      ).toBeInTheDocument();
    });
  },
};

export const Vertical: Story = {
  render: () => (
    <Tabs defaultValue="perfil" orientation="vertical" className="max-w-xl">
      <TabsList>
        <TabsTrigger value="perfil">Perfil</TabsTrigger>
        <TabsTrigger value="notificacoes">Notificações</TabsTrigger>
        <TabsTrigger value="seguranca">Segurança</TabsTrigger>
      </TabsList>
      <TabsContent value="perfil">
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Dados cadastrais da servidora ou servidor na SMUL.
        </p>
      </TabsContent>
      <TabsContent value="notificacoes">
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Preferências de avisos por e-mail e alertas internos.
        </p>
      </TabsContent>
      <TabsContent value="seguranca">
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Histórico de sessões ativas e permissões de acesso.
        </p>
      </TabsContent>
    </Tabs>
  ),
};
