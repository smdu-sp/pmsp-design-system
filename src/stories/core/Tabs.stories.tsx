import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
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
};
