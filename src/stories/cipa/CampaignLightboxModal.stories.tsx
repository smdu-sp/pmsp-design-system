import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Toaster } from "sonner";
import { Eye } from "lucide-react";
import {
  CipaButton,
  CipaCampaignLightboxModal,
  CipaMotionProvider,
  type CipaCampaignLightboxModalProps,
} from "@/components/cipa";
import { CIPA_SAMPLE_CAMPAIGNS } from "@/utils/cipa/mockData";
import type { CampaignItem } from "@/utils/cipa/types";

const meta: Meta<CipaCampaignLightboxModalProps> = {
  title: "CIPA/CampaignLightboxModal",
  component: CipaCampaignLightboxModal,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Modal Lightbox de campanhas da **CIPA SMUL** com animações via `framer-motion`, notificações via `sonner`, carrossel arrastável (touch/mouse swipe), navegação por teclado (`ArrowLeft`, `ArrowRight`, `Escape`), focus trap, compartilhamento de link e download do cartaz.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<CipaCampaignLightboxModalProps>;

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

        <CipaCampaignLightboxModal
          campaign={campaign}
          onClose={() => setCampaign(null)}
        />
      </CipaMotionProvider>
    );
  },
};
