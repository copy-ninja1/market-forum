import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { BackButton } from "@/components/layout/BackButton";
import {
  defaultHeaderTitleFor,
  fallbackPathFor,
  isRootPagePath,
  ROUTES,
} from "@/constants/route.constants";

describe("isRootPagePath", () => {
  it("treats static top-level pages as root pages with the hamburger menu", () => {
    expect(isRootPagePath(ROUTES.home)).toBe(true);
    expect(isRootPagePath(ROUTES.browse)).toBe(true);
    expect(isRootPagePath(ROUTES.createListing)).toBe(true);
    expect(isRootPagePath(ROUTES.privacy)).toBe(true);
    expect(isRootPagePath(ROUTES.terms)).toBe(true);
    expect(isRootPagePath(ROUTES.cookies)).toBe(true);
    expect(isRootPagePath(ROUTES.acceptableUse)).toBe(true);
    expect(isRootPagePath(ROUTES.safety)).toBe(true);
    expect(isRootPagePath(ROUTES.dashboard)).toBe(true);
    expect(isRootPagePath(ROUTES.myListings)).toBe(true);
    expect(isRootPagePath(ROUTES.profile)).toBe(true);
  });

  it("treats dynamic detail pages as deep nested pages with a back button", () => {
    expect(isRootPagePath("/listings/abc123")).toBe(false);
    expect(isRootPagePath("/listings/abc123/edit")).toBe(false);
    expect(isRootPagePath("/members/user-1")).toBe(false);
  });
});

describe("defaultHeaderTitleFor", () => {
  it("provides fallback header titles for nested pages", () => {
    expect(defaultHeaderTitleFor("/listings/abc123")).toBe("Listing");
    expect(defaultHeaderTitleFor("/listings/abc123/edit")).toBe("Edit listing");
    expect(defaultHeaderTitleFor("/members/user-1")).toBe("Member profile");
    expect(defaultHeaderTitleFor(ROUTES.home)).toBe("");
  });
});

describe("fallbackPathFor", () => {
  it("maps nested routes to their logical parent destinations", () => {
    expect(fallbackPathFor(ROUTES.createListing)).toBe(ROUTES.myListings);
    expect(fallbackPathFor("/listings/abc123/edit")).toBe(ROUTES.myListings);
    expect(fallbackPathFor("/listings/abc123")).toBe(ROUTES.browse);
    expect(fallbackPathFor("/members/user-1")).toBe(ROUTES.browse);
    expect(fallbackPathFor(ROUTES.profile)).toBe(ROUTES.dashboard);
    expect(fallbackPathFor(ROUTES.myListings)).toBe(ROUTES.dashboard);
    expect(fallbackPathFor(ROUTES.browse)).toBe(ROUTES.home);
    expect(fallbackPathFor(ROUTES.home)).toBe(ROUTES.home);
  });
});

describe("BackButton", () => {
  it("falls back to the parent route on a direct deep-link visit", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={["/listings/abc123"]}>
        <Routes>
          <Route path="/listings/abc123" element={<BackButton />} />
          <Route path={ROUTES.browse} element={<div>Browse page</div>} />
        </Routes>
      </MemoryRouter>,
    );

    await user.click(screen.getByRole("button", { name: "Go back" }));
    expect(screen.getByText("Browse page")).toBeInTheDocument();
  });

  it("pops browser history when an in-app previous page exists", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter
        initialEntries={[ROUTES.browse, "/listings/abc123"]}
        initialIndex={1}
      >
        <Routes>
          <Route path={ROUTES.browse} element={<div>Browse page</div>} />
          <Route
            path="/listings/abc123"
            element={<BackButton />}
          />
        </Routes>
      </MemoryRouter>,
    );

    await user.click(screen.getByRole("button", { name: "Go back" }));
    expect(screen.getByText("Browse page")).toBeInTheDocument();
  });
});
