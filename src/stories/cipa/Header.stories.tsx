import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { CipaHeader, type CipaHeaderProps } from "@/components/cipa";
import { CIPA_DEFAULT_NAV_ITEMS } from "@/utils/cipa/constants";

const meta: Meta<CipaHeaderProps> = {
  title: "CIPA/Layout/Header",
  component: CipaHeader,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Cabeçalho sticky da **CIPA SMUL** com logotipo institucional, navegação em pílulas (`bg-cipa` no item ativo) para desktop e menu dropdown animado para mobile com fechamento via `Escape` e clique externo.",
      },
    },
  },
  args: {
    items: CIPA_DEFAULT_NAV_ITEMS,
    activeHref: "/cipa",
    brandTitle: "CIPA SMUL",
    brandSubtitle: "Prevenção de acidentes e assédio",
    logoSrc: "/cipa/logo-cipa.svg",
  },
  render: (args) => {
    const [activeHref, setActiveHref] = React.useState(args.activeHref);
    return (
      <CipaHeader
        {...args}
        activeHref={activeHref}
        onNavigate={(href) => setActiveHref(href)}
      />
    );
  },
};

export default meta;
type Story = StoryObj<CipaHeaderProps>;

export const Default: Story = {};

export const CampanhasActive: Story = {
  args: {
    activeHref: "/cipa/campanhas",
  },
};
