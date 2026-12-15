import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Link, MemoryRouter, Route, Routes } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { authRequiredMessage, ROUTES, isAuthRequiredPath } from "@/constants/route.constants";
import { AuthGateProvider } from "@/features/auth/components/AuthGateProvider";

const authState = {
  isAuthenticated: false,
  isLoading: false,
};

vi.mock("@/features/auth/hooks/useAuth", () => ({
  useAuth: () => authState,
}));

function renderAuthGate(initialPath = ROUTES.safety) {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <Routes>
        <Route element={<AuthGateProvider />}>
          <Route path={ROUTES.browse} element={<div>Browse page</div>} />
          <Route
            path={ROUTES.safety}
            element={
              <div>
                Safety page
                <Link to={ROUTES.createListing}>Post an item</Link>
                <Link to={ROUTES.signIn}>Sign in</Link>
                <Link to={ROUTES.signUp}>Create an account</Link>
              </div>
            }
          />
          <Route path={ROUTES.createListing} element={<div>New listing page</div>} />
          <Route path={ROUTES.signIn} element={<div>Sign in page</div>} />
          <Route path={ROUTES.signUp} element={<div>Sign up page</div>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
}

describe("isAuthRequiredPath", () => {
  it("flags protected routes and leaves public/auth routes alone", () => {
    expect(isAuthRequiredPath(ROUTES.dashboard)).toBe(true);
    expect(isAuthRequiredPath(ROUTES.myListings)).toBe(true);
    expect(isAuthRequiredPath(ROUTES.profile)).toBe(true);
    expect(isAuthRequiredPath(ROUTES.createListing)).toBe(true);
    expect(isAuthRequiredPath("/listings/abc123/edit")).toBe(true);
    expect(isAuthRequiredPath(ROUTES.adminOverview)).toBe(true);
    expect(isAuthRequiredPath(ROUTES.adminReports)).toBe(true);

    expect(isAuthRequiredPath(ROUTES.home)).toBe(false);
    expect(isAuthRequiredPath(ROUTES.browse)).toBe(false);
    expect(isAuthRequiredPath(ROUTES.safety)).toBe(false);
    expect(isAuthRequiredPath(ROUTES.privacy)).toBe(false);
    expect(isAuthRequiredPath("/listings/abc123")).toBe(false);
    expect(isAuthRequiredPath("/members/some-uid")).toBe(false);
    expect(isAuthRequiredPath(ROUTES.signIn)).toBe(false);
    expect(isAuthRequiredPath(ROUTES.signUp)).toBe(false);
    expect(isAuthRequiredPath(ROUTES.passwordReset)).toBe(false);
  });
});

describe("authRequiredMessage", () => {
  it("names the feature the user is trying to use", () => {
    expect(authRequiredMessage(ROUTES.createListing)).toBe(
      "You need to sign in to list your product.",
    );
    expect(authRequiredMessage("/listings/abc/edit")).toBe(
      "You need to sign in to edit this listing.",
    );
    expect(authRequiredMessage(ROUTES.myListings)).toBe(
      "You need to sign in to manage your listings.",
    );
    expect(authRequiredMessage(ROUTES.dashboard)).toBe(
      "You need to sign in to view your dashboard.",
    );
    expect(authRequiredMessage(ROUTES.profile)).toBe(
      "You need to sign in to manage your profile.",
    );
    expect(authRequiredMessage(ROUTES.adminReports)).toBe(
      "You need to sign in to access the admin console.",
    );
    expect(authRequiredMessage("/unknown")).toBe("You need to sign in to use this feature.");
  });
});

describe("AuthGateProvider", () => {
  beforeEach(() => {
    authState.isAuthenticated = false;
    authState.isLoading = false;
  });

  it("shows a sign-in modal naming the feature when a signed-out user clicks a protected link", async () => {
    const user = userEvent.setup();
    renderAuthGate();

    await user.click(screen.getByRole("link", { name: "Post an item" }));

    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveTextContent("Sign in required");
    expect(dialog).toHaveTextContent("You need to sign in to list your product.");
    expect(screen.queryByText("New listing page")).not.toBeInTheDocument();
    expect(screen.getByText("Safety page")).toBeInTheDocument();
  });

  it("navigates directly when clicking a sign-up link", async () => {
    const user = userEvent.setup();
    renderAuthGate();

    await user.click(screen.getByRole("link", { name: "Create an account" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByText("Sign up page")).toBeInTheDocument();
  });

  it("navigates directly when clicking a sign-in link", async () => {
    const user = userEvent.setup();
    renderAuthGate();

    await user.click(screen.getByRole("link", { name: "Sign in" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByText("Sign in page")).toBeInTheDocument();
  });

  it("sends the user to sign in when confirming the modal", async () => {
    const user = userEvent.setup();
    renderAuthGate();

    await user.click(screen.getByRole("link", { name: "Post an item" }));
    await user.click(within(screen.getByRole("dialog")).getByRole("link", { name: "Sign in" }));

    expect(screen.getByText("Sign in page")).toBeInTheDocument();
  });

  it("allows protected links when the user is signed in", async () => {
    authState.isAuthenticated = true;
    const user = userEvent.setup();
    renderAuthGate();

    await user.click(screen.getByRole("link", { name: "Post an item" }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByText("New listing page")).toBeInTheDocument();
  });
});
