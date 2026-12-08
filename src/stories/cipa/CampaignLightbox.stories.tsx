import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Toaster } from "sonner";
import { Eye } from "lucide-react";
import {
  CipaButton,
  CipaCampaignLightbox,
  CipaMotionProvider,
  type CipaCampaignLightboxProps,
} from "@/components/cipa";
import { CIPA_SAMPLE_CAMPAIGNS } from "@/utils/cipa/mockData";
import type { CampaignItem } from "@/utils/cipa/types";

const meta: Meta<CipaCampaignLightboxProps> = {
  title: "CIPA/Campanhas/CampaignLightbox",
  component: CipaCampaignLightbox,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Lightbox de campanhas da **CIPA SMUL** com animações via `framer-motion`, notificações via `sonner`, carrossel arrastável (touch/mouse swipe), navegação por teclado (`ArrowLeft`, `ArrowRight`, `Escape`), focus trap, compartilhamento de link e download do cartaz.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<CipaCampaignLightboxProps>;

export const Interactive: Story = {
  render: () => {
    const [campaign, setCampaign] = React.useState<CampaignItem | null>(null);

    return (
      <CipaMotionProvider>
        <Toaster richColors position="bottom-right" />
        <div className="flex flex-wrap gap-3">
          {CIPA_SAMPLE_CAMPAIGNS.map((item) => (
            <CipaButton
              key={item.id}
              title={`Abrir: ${item.title}`}
              leftIcon={<Eye size={14} aria-hidden="true" />}
              onClick={() => setCampaign(item)}
            />
          ))}
        </div>

        <CipaCampaignLightbox
          campaign={campaign}
          onClose={() => setCampaign(null)}
        />
      </CipaMotionProvider>
    );
  },
};
