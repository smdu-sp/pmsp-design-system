import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  IntranetCard,
  IntranetEventCard,
  IntranetHeader,
  IntranetPost,
  IntranetSidebar,
} from "@/components";
import { INTRANET_SAMPLE_EVENT } from "@/utils/intranetEventCard";
import { INTRANET_SAMPLE_POST } from "@/utils/intranetPost";
import { INTRANET_CARD_SAMPLE_NOTICES } from "@/utils/intranetCard";

const meta: Meta = {
  title: "Intranet/Templates/PortalLayout",
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Template completo do portal **Intranet SMUL** integrando `IntranetHeader`, `IntranetSidebar`, feed de publicações (`IntranetPost`), agenda (`IntranetEventCard`) e painel lateral (`IntranetCard`).",
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => {
    const [activeNav, setActiveNav] = React.useState("inicio");

    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-4 sm:p-6 space-y-6">
        <IntranetHeader />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[260px_1fr_320px] gap-6 items-start">
          <IntranetSidebar
            activeItemId={activeNav}
            onItemSelect={(item) => setActiveNav(item.id)}
          />

          <main className="space-y-6">
            <IntranetPost {...INTRANET_SAMPLE_POST} />
          </main>

          <aside className="space-y-6">
            <IntranetEventCard {...INTRANET_SAMPLE_EVENT} />
            <IntranetCard
              variant="text"
              title="Avisos Institucionais"
              items={INTRANET_CARD_SAMPLE_NOTICES}
            />
          </aside>
        </div>
      </div>
    );
  },
};
