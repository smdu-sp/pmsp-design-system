import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { ArrowRight } from "lucide-react";
import {
  CipaButton,
  CipaPageHeader,
  type CipaPageHeaderProps,
} from "@/components/cipa";

const meta: Meta<CipaPageHeaderProps> = {
  title: "CIPA/Layout/PageHeader",
  component: CipaPageHeader,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Cabeçalho padrão das subpáginas da **CIPA SMUL** (`Equipe`, `Fale Conosco`, `Informações`, `Parcerias`, `Vídeos`), combinando o link `CipaBackLink`, badge institucional, título, descrição e área opcional de ações.",
      },
    },
  },
  args: {
    badge: "Gestão 2026–2028",
    title: "Integrantes da CIPA SMUL",
    description:
      "Conheça a gestão atual, os grupos de trabalho (GTs) e os ramais de cada coordenadoria.",
    showBorder: true,
  },
};

export default meta;
type Story = StoryObj<CipaPageHeaderProps>;

export const Default: Story = {};

export const WithActions: Story = {
  args: {
    badge: "Acervo e Orientações",
    title: "Temos bastante informação para compartilhar",
    description:
      "Cartazes, e-mails informativos, mapa de risco, legislação e muito mais.",
    showBorder: true,
    actions: (
      <CipaButton
        title="Ver Campanhas"
        icon={<ArrowRight size={14} aria-hidden="true" />}
      />
    ),
  },
};
