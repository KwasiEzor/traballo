import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ClientList } from "@/components/dashboard/client-list";

const base = { email: null, phone: null, address: null };
const CLIENTS = [
  { ...base, id: "1", name: "Émile Bernard", address: "14 rue des Tilleuls\nCharleroi" },
  { ...base, id: "2", name: "M. Rossi", phone: "0470/55.50.12" },
];

const names = () =>
  screen.queryAllByRole("link").filter((l) => l.getAttribute("href")?.startsWith("/dashboard"))
    .length;

describe("ClientList", () => {
  it("finds a client without accents, by town, or by phone digits", async () => {
    const user = userEvent.setup();
    render(<ClientList clients={CLIENTS} />);
    const search = screen.getByRole("searchbox", { name: "Chercher un client" });
    expect(names()).toBe(2);

    await user.type(search, "emile");
    expect(names()).toBe(1);
    expect(screen.getByText("Émile Bernard")).toBeInTheDocument();

    await user.clear(search);
    await user.type(search, "charleroi");
    expect(screen.getByText("Émile Bernard")).toBeInTheDocument();
    expect(screen.queryByText("M. Rossi")).toBeNull();

    await user.clear(search);
    await user.type(search, "0470 55 50");
    expect(screen.getByText("M. Rossi")).toBeInTheDocument();
    expect(names()).toBe(1);
  });

  it("says so when nobody matches", async () => {
    const user = userEvent.setup();
    render(<ClientList clients={CLIENTS} />);
    await user.type(screen.getByRole("searchbox"), "zzz");
    expect(screen.getByRole("status")).toHaveTextContent("Personne à ce nom");
  });

  it("offers to call, and marks the open client", () => {
    render(<ClientList clients={CLIENTS} currentId="2" />);
    expect(screen.getByRole("link", { name: "Appeler M. Rossi" })).toHaveAttribute(
      "href",
      "tel:0470555012"
    );
    expect(screen.getByRole("link", { current: "page" })).toHaveTextContent("M. Rossi");
  });
});
