import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Toaster } from "sonner";
import {
  CipaCampaignLightboxModal,
  CipaCampaignTimelineCard,
  CipaMotionProvider,
  type CipaCampaignTimelineCardProps,
} from "@/components/cipa";
import { CIPA_SAMPLE_CAMPAIGNS } from "@/utils/cipa/mockData";
import type { CampaignItem } from "@/utils/cipa/types";

const meta: Meta<CipaCampaignTimelineCardProps> = {
  title: "CIPA/CampaignTimelineCard",
  component: CipaCampaignTimelineCard,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Cartão da linha do tempo de campanhas da **CIPA SMUL** com arte responsiva (`16:9` desktop / `9:16` mobile), contador de cartazes, overlay de zoom no hover e integração com o `CipaCampaignLightboxModal`.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<CipaCampaignTimelineCardProps>;

export const TimelineInteractive: Story = {
  render: () => {
    const [activeCampaign, setActiveCampaign] =
      React.useState<CampaignItem | null>(null);

    return (
      <CipaMotionProvider>
        <Toaster richColors position="bottom-right" />
        <section className="relative py-4 max-w-5xl mx-auto">
          <div
            aria-hidden="true"
            className="campaign-timeline-line absolute top-0 bottom-0 left-4 md:left-1/2 md:-translate-x-1/2 w-0.5 bg-cipa/25"
          />
          <ol className="flex flex-col gap-10">
            {CIPA_SAMPLE_CAMPAIGNS.map((campaign, index) => (
              <CipaCampaignTimelineCard
                key={campaign.id}
                campaign={campaign}
                index={index}
                onOpen={setActiveCampaign}
              />
            ))}
          </ol>
        </section>

        <CipaCampaignLightboxModal
          campaign={activeCampaign}
          onClose={() => setActiveCampaign(null)}
        />
      </CipaMotionProvider>
    );
  },
};
