import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  CafCard,
  CafHeader,
  CafTable,
  CAF_CARD_SAMPLE_ACTIONS,
  CAF_DEFAULT_COLUMNS,
  CAF_DEFAULT_HEADER_ITEMS,
  CAF_DEFAULT_PAGE_SIZE_OPTIONS,
  CAF_TABLE_SAMPLE_DATA,
} from "@/components";

const meta: Meta = {
  title: "Sistema-CAF/Templates/PainelLayout",
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Template completo do **Sistema-CAF** combinando `CafHeader`, cartões de ação rápida (`CafCard`) e tabela administrativa paginada (`CafTable`).",
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => {
    const [active, setActive] = React.useState<string | null>("avaliacoes");

    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-4 sm:p-6">
        <div className="max-w-6xl mx-auto space-y-6">
          <CafHeader
            items={CAF_DEFAULT_HEADER_ITEMS}
            activeId={active}
            onActiveChange={setActive}
            badges={{ avaliacoes: 12, salas: 48 }}
          />

          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CAF_CARD_SAMPLE_ACTIONS.slice(0, 3).map((action, idx) => (
              <CafCard
                key={idx}
                title={action.title}
                subtitle={action.subtitle}
              />
            ))}
          </section>

          <CafTable
            columns={CAF_DEFAULT_COLUMNS}
            data={CAF_TABLE_SAMPLE_DATA}
            pageSize={5}
            pageSizeOptions={CAF_DEFAULT_PAGE_SIZE_OPTIONS}
          />
        </div>
      </div>
    );
  },
};
