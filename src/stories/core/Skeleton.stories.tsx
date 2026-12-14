import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Skeleton, type SkeletonProps } from "@/components";

const meta: Meta<SkeletonProps> = {
  title: "Core/UI/Skeleton",
  component: Skeleton,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Placeholder animado (`aria-hidden=\"true\"`) para estados de carregamento de cards, listas e avatares.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<SkeletonProps>;

export const CardSkeleton: Story = {
  render: () => (
    <div className="max-w-sm rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-4">
      <div className="flex items-center gap-3">
        <Skeleton shape="circular" className="h-10 w-10 shrink-0" />
        <div className="flex-1 space-y-2">
          <Skeleton shape="text" className="w-2/3" />
          <Skeleton shape="text" className="h-3 w-1/2" />
        </div>
      </div>
      <Skeleton shape="rectangular" className="h-28 w-full" />
    </div>
  ),
};
