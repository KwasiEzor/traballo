import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { Hero } from "@/components/marketing/hero";
import { DayStory } from "@/components/marketing/day-story";
import { TradeWall } from "@/components/marketing/trade-wall";
import { TRADES } from "@/lib/artisan/trades";

describe("page d'accueil", () => {
  it("affiche le titre et l'inscription dès le chargement, sans animation d'entrée", () => {
    render(<Hero />);
    const title = screen.getByRole("heading", { level: 1 });
    expect(title.textContent).toMatch(/À\svous le\smétier/);
    for (let el: HTMLElement | null = title; el; el = el.parentElement) {
      expect(el.style.opacity).toBe("");
    }
    expect(
      screen.getByRole("link", { name: "Créer mon compte gratuit" }).getAttribute("href")
    ).toMatch(/\/auth\/signup$/);
  });

  it("présente plusieurs métiers et s'arrête sur celui qu'on choisit", () => {
    render(<Hero />);
    const lutherie = screen.getByRole("button", { name: "Lutherie" });
    fireEvent.click(lutherie);
    expect(lutherie.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByRole("button", { name: "Relancer le défilement" })).toBeTruthy();
    expect(screen.getByAltText(/luthier/)).toBeTruthy();
    for (const button of document.querySelectorAll("button[data-trade]")) {
      expect(TRADES.some((t) => t.value === button.getAttribute("data-trade"))).toBe(true);
    }
  });

  it("raconte la journée dans l'ordre et précise le plan de l'assistant", () => {
    render(<DayStory />);
    expect(screen.getAllByRole("listitem").map((li) => li.querySelector("time")?.dateTime)).toEqual(
      ["07:30", "11:00", "16:00", "21:00"]
    );
    expect(screen.getByText(/plan Business/)).toBeTruthy();
  });

  it("ne montre que des métiers proposés à l'inscription", () => {
    render(<TradeWall />);
    for (const item of screen.getAllByRole("listitem")) {
      const trade = item.getAttribute("data-trade");
      expect(TRADES.some((t) => t.value === trade)).toBe(true);
    }
  });
});
