import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Toaster, toast } from "sonner";
import { CipaAlertBanner, type CipaAlertBannerProps } from "@/components/cipa";

const meta: Meta<CipaAlertBannerProps> = {
  title: "CIPA/Layout/AlertBanner",
  component: CipaAlertBanner,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Faixa de alerta institucional da **CIPA SMUL** em verde `#1f7a3d` (`bg-cipa`) voltada ao canal de denúncia e acolhimento contra assédio moral ou sexual.",
      },
    },
  },
  args: {
    message:
      "Sofreu ou presenciou assédio moral ou sexual? Você não está sozinho(a).",
    buttonTitle: "Canal de denúncia e Acolhimento",
  },
  render: (args) => (
    <>
      <Toaster richColors position="bottom-right" />
      <CipaAlertBanner
        {...args}
        onButtonClick={() =>
          toast.info("Redirecionando para o Canal de Acolhimento da CIPA SMUL.")
        }
      />
    </>
  ),
};

export default meta;
type Story = StoryObj<CipaAlertBannerProps>;

export const Default: Story = {};

export const CustomMessage: Story = {
  args: {
    message: "Semana Interna de Prevenção de Acidentes (SIPAT 2026) aberta!",
    buttonTitle: "Ver programação",
  },
};
