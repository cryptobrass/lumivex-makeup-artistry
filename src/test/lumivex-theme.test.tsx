import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import { beforeEach, describe, expect, it } from "vitest";
import { StickyNav } from "@/components/lumivex/StickyNav";

function renderNavigation() {
  const rootRoute = createRootRoute();
  const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/",
    component: StickyNav,
  });
  const router = createRouter({
    routeTree: rootRoute.addChildren([indexRoute]),
    history: createMemoryHistory({ initialEntries: ["/"] }),
  });

  return render(<RouterProvider router={router} />);
}

describe("Lumivex color mode", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.removeAttribute("data-theme");
  });

  it("switches modes and remembers the selection", async () => {
    renderNavigation();

    fireEvent.click(await screen.findByRole("button", { name: "Switch to light mode" }));

    await waitFor(() => {
      expect(document.documentElement).toHaveAttribute("data-theme", "light");
    });
    expect(window.localStorage.getItem("lumivex-theme")).toBe("light");
    expect(screen.getByRole("button", { name: "Switch to dark mode" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );

    fireEvent.click(screen.getByRole("button", { name: "Switch to dark mode" }));
    await waitFor(() => {
      expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    });
    expect(window.localStorage.getItem("lumivex-theme")).toBe("dark");
  });

  it("restores the saved mode on mount", async () => {
    window.localStorage.setItem("lumivex-theme", "light");
    renderNavigation();

    await screen.findByRole("button", { name: "Switch to dark mode" });

    expect(document.documentElement).toHaveAttribute("data-theme", "light");
  });
});
