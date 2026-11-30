import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import JoinPage from "../../../src/app/join/page";

afterEach(() => {
  cleanup();
  window.history.replaceState(null, "", "/");
});

describe("JoinPage", () => {
  it("WF3-3 shows the join page with the code of a /join/* address", () => {
    window.history.replaceState(null, "", "/join/ABC123");
    render(<JoinPage />);

    expect(screen.getByRole("heading", { level: 1, name: "Join a trip" })).toBeDefined();
    expect(screen.getByTestId("invitation-code").textContent).toBe("ABC123");
  });

  it("shows no code at /join itself", () => {
    window.history.replaceState(null, "", "/join");
    render(<JoinPage />);

    expect(screen.getByRole("heading", { level: 1, name: "Join a trip" })).toBeDefined();
    expect(screen.queryByTestId("invitation-code")).toBeNull();
  });
});
