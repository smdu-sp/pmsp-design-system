"use client";

import * as React from "react";
import type { CampaignItem } from "@/utils/cipa/types";

export interface CipaTempCampaignsContextValue {
  tempCampaigns: CampaignItem[];
  latestTempCampaign: CampaignItem | null;
  addTempCampaign: (campaign: CampaignItem) => void;
  clearTempCampaigns: () => void;
}

const CipaTempCampaignsContext =
  React.createContext<CipaTempCampaignsContextValue>({
    tempCampaigns: [],
    latestTempCampaign: null,
    addTempCampaign: () => {},
    clearTempCampaigns: () => {},
  });

function revokeCampaignUrls(campaigns: CampaignItem[]) {
  campaigns.forEach((c) => {
    c.images.forEach((img) => {
      if (img.desktopSrc.startsWith("blob:")) {
        URL.revokeObjectURL(img.desktopSrc);
      }
    });
  });
}

export function CipaTempCampaignsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [tempCampaigns, setTempCampaigns] = React.useState<CampaignItem[]>([]);
  const campaignsRef = React.useRef<CampaignItem[]>([]);
  campaignsRef.current = tempCampaigns;

  const addTempCampaign = React.useCallback((campaign: CampaignItem) => {
    setTempCampaigns((prev) => [campaign, ...prev]);
  }, []);

  const clearTempCampaigns = React.useCallback(() => {
    setTempCampaigns((prev) => {
      revokeCampaignUrls(prev);
      return [];
    });
  }, []);

  React.useEffect(() => {
    return () => {
      revokeCampaignUrls(campaignsRef.current);
    };
  }, []);

  return (
    <CipaTempCampaignsContext.Provider
      value={{
        tempCampaigns,
        latestTempCampaign: tempCampaigns[0] ?? null,
        addTempCampaign,
        clearTempCampaigns,
      }}
    >
      {children}
    </CipaTempCampaignsContext.Provider>
  );
}

export function useCipaTempCampaigns() {
  return React.useContext(CipaTempCampaignsContext);
}
