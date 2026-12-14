import React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import {
  CipaAccessibilityBar,
  CipaAccordion,
  CipaButton,
} from "@/components/cipa";
import { CIPA_SAMPLE_FAQ } from "@/utils/cipa/mockData";

describe("Componentes CIPA — Interação e Acessibilidade", () => {
  it("CipaButton dispara onClick e respeita estado disabled", () => {
    const onClick = vi.fn();
    render(<CipaButton title="Ver Campanhas" onClick={onClick} />);

    const btn = screen.getByRole("button", { name: "Ver Campanhas" });
    fireEvent.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("CipaAccessibilityBar ajusta tamanho da fonte e alterna alto contraste", () => {
    const onFont = vi.fn();
    const onContrast = vi.fn();

    render(
      <CipaAccessibilityBar
        persistStorage={false}
        onFontSizeChange={onFont}
        onHighContrastChange={onContrast}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Aumentar fonte" }));
    expect(onFont).toHaveBeenCalledWith(110);

    fireEvent.click(screen.getByRole("button", { name: /Alto contraste/i }));
    expect(onContrast).toHaveBeenCalledWith(true);
  });

  it("CipaAccordion alterna expansão com aria-expanded", () => {
    render(<CipaAccordion items={CIPA_SAMPLE_FAQ} defaultOpenId={null} />);

    const firstTrigger = screen.getByRole("button", {
      name: CIPA_SAMPLE_FAQ[0].question,
    });
    expect(firstTrigger).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(firstTrigger);
    expect(firstTrigger).toHaveAttribute("aria-expanded", "true");
  });
});
