import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import ThemeToggle from "../ThemeToggle";

describe("ThemeToggle", () => {
  it("renders the theme toggle button", () => {
    render(<ThemeToggle lang="es" />);
    const button = screen.getByRole("button");
    expect(button).toBeInTheDocument();
  });

  it("toggles theme on click", async () => {
    render(<ThemeToggle lang="es" />);

    // Flush the queueMicrotask sync so state matches the DOM (jsdom starts without "dark")
    await act(async () => {});

    const button = screen.getByRole("button");

    const setItemSpy = vi.spyOn(globalThis.localStorage, "setItem");

    await act(async () => {
      fireEvent.click(button);
    });

    // Since default is light (no saved theme, no system dark preference), clicking toggles to dark
    expect(setItemSpy).toHaveBeenCalledWith("theme", "dark");

    setItemSpy.mockRestore();
  });

  it("has correct aria-label", () => {
    render(<ThemeToggle lang="es" />);
    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("aria-label");
  });
});
