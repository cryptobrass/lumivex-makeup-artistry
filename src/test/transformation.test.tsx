import { fireEvent, render, screen } from "@testing-library/react";
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { Transformation } from "@/components/lumivex/Transformation";

function renderTransformation() {
  const rootRoute = createRootRoute({ component: Outlet });
  const transformationRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/transformation",
    component: Transformation,
  });
  const contactRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/contact",
    component: () => null,
  });
  const router = createRouter({
    routeTree: rootRoute.addChildren([transformationRoute, contactRoute]),
    history: createMemoryHistory({ initialEntries: ["/transformation"] }),
  });

  return render(<RouterProvider router={router} />);
}

describe("Transformation carousel", () => {
  it("shows one comparison at a time and lets visitors choose a slide", async () => {
    renderTransformation();

    expect(await screen.findAllByRole("slider")).toHaveLength(1);
    expect(screen.getByAltText("Client before her makeup transformation")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Next transformation" }));

    expect(screen.getAllByRole("slider")).toHaveLength(1);
    expect(
      screen.getByAltText(
        "Client before soft-glam makeup, with a natural complexion and minimal eye makeup",
      ),
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", {
        name: "Show transformation 9: Classic glamour, reimagined.",
      }),
    );

    expect(
      screen.getByAltText("Brunette client before makeup in a patterned jacket at a beauty counter"),
    ).toBeInTheDocument();
  });
});
