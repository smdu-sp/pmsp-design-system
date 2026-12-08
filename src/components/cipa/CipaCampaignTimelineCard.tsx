"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Calendar, Images, ZoomIn } from "lucide-react";
import type { CampaignItem } from "@/utils/cipa/types";
import { CipaResponsiveCampaignArt } from "./CipaResponsiveCampaignArt";

export interface CipaCampaignTimelineCardProps {
  campaign: CampaignItem;
  index: number;
  onOpen: (campaign: CampaignItem) => void;
}

export function CipaCampaignTimelineCard({
  campaign,
  index,
  onOpen,
}: CipaCampaignTimelineCardProps) {
  const isLeft = index % 2 === 0;
  const coverSlide = campaign.images[0];

  return (
    <motion.li
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.28,
        delay: Math.min(index * 0.06, 0.3),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative grid grid-cols-1 md:grid-cols-2 items-center gap-6 md:gap-12 pl-12 md:pl-0"
    >
      {/* Marcador na linha do tempo */}
      <div
        aria-hidden="true"
        className="campaign-timeline-dot absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-cipa ring-4 ring-white shadow-sm z-10"
      />

      <div
        className={isLeft ? "md:col-start-1 md:pr-4" : "md:col-start-2 md:pl-4"}
      >
        <button
          type="button"
          onClick={() => onOpen(campaign)}
          aria-label={`Abrir campanha de ${campaign.dateFormatted}: ${campaign.title}`}
          className="campaign-card-btn w-full text-left group bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-sm hover:shadow-md hover:border-cipa/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-cipa transition-all cursor-pointer flex flex-col gap-4"
        >
          {coverSlide && (
            <div className="relative w-full overflow-hidden rounded-xl">
              <CipaResponsiveCampaignArt
                slide={coverSlide}
                campaignTitle={campaign.title}
                dateBadge={campaign.dateFormatted}
              />

              {campaign.images.length > 1 && (
                <span className="absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 bg-black/75 text-white text-[11px] font-bold px-2.5 py-1 rounded-full backdrop-blur-sm">
                  <Images className="w-3.5 h-3.5" aria-hidden="true" />
                  {campaign.images.length} cartazes
                </span>
              )}

              <div className="campaign-zoom-overlay absolute inset-0 z-20 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center rounded-xl">
                <span className="campaign-zoom-pill inline-flex items-center gap-1.5 bg-white text-gray-900 text-xs font-bold px-3.5 py-2 rounded-full shadow">
                  <ZoomIn className="w-4 h-4" aria-hidden="true" />
                  Abrir campanha
                </span>
              </div>
            </div>
          )}

          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-cipa bg-cipa/10 px-2.5 py-1 rounded-full whitespace-nowrap">
                <Calendar className="w-3 h-3 shrink-0" aria-hidden="true" />
                {campaign.dateFormatted}
              </span>
              <span className="text-[11px] font-medium text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full whitespace-nowrap">
                {campaign.tag}
              </span>
            </div>

            <h2 className="text-base sm:text-lg font-bold text-gray-900 group-hover:text-cipa transition-colors">
              {campaign.title}
            </h2>
            <p className="text-xs text-gray-600 leading-relaxed">
              {campaign.description}
            </p>
          </div>
        </button>
      </div>
    </motion.li>
  );
}
