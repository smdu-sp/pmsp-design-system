import { describe, expect, it } from "vitest";
import {
  formatDatePreview,
  formatIsoDatePtBr,
  getTodayIsoDate,
} from "../cipa/dateUtils";
import { getInitials, matchesGroup } from "../cipa/teamUtils";
import { cleanLineArtifacts, summarizeCampaignFromSlides } from "../cipa/ocrCartaz";
import { cn } from "../cn";

describe("Utilitários CIPA e Core", () => {
  it("combina classes Tailwind corretamente com cn()", () => {
    expect(cn("px-2 py-1", "px-4")).toBe("py-1 px-4");
  });

  it("formata datas ISO para PT-BR e prévia de campanha", () => {
    expect(formatIsoDatePtBr("2026-09-30")).toBe("30/09/2026");
    expect(formatDatePreview("2026-09-30")).toEqual({
      formatted: "30/09/2026",
      label: "30 de Setembro",
      year: "2026",
    });
    expect(getTodayIsoDate()).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it("gera iniciais ignorando preposições e filtra grupos de trabalho", () => {
    expect(getInitials("Ana Carolina da Silva")).toBe("AS");
    expect(getInitials("Roberto")).toBe("RO");
    expect(getInitials("   ")).toBe("CI");

    const director = {
      id: 1,
      name: "Ana",
      role: "Presidente",
      department: "GT Comunicação",
    };
    const member = {
      id: 2,
      name: "Lucas",
      role: "—",
      department: "GT Ergonomia",
    };

    expect(matchesGroup(director, "Todos")).toBe(true);
    expect(matchesGroup(director, "Diretoria")).toBe(true);
    expect(matchesGroup(member, "Diretoria")).toBe(false);
    expect(matchesGroup(member, "ergonomia")).toBe(true);
  });

  it("limpa artefatos de OCR e resume textos de slides removendo boilerplate", () => {
    expect(cleanLineArtifacts("•• —  Segurança   Elétrica ")).toBe(
      "Segurança Elétrica",
    );

    const summary = summarizeCampaignFromSlides([
      "Aqui na SMUL tem CIPA\nDesligue equipamentos elétricos ao final do expediente.\nNunca puxe o cabo pelo fio, puxe sempre pelo plug.",
    ]);
    expect(summary).toContain("Desligue equipamentos elétricos");
    expect(summary).not.toContain("Aqui na SMUL tem CIPA");
  });
});
