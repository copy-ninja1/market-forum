import { createBrowserRouter, Navigate } from "react-router-dom";
import { AdminRoute } from "@/app/AdminRoute";
import { AdminLayout } from "@/app/layouts/AdminLayout";
import { AuthLayout } from "@/app/layouts/AuthLayout";
import { PublicLayout } from "@/app/layouts/PublicLayout";
import { ProtectedRoute } from "@/app/ProtectedRoute";
import { ROUTES } from "@/constants/route.constants";
import { AdminCategoriesPage, ModerationQueuePage } from "@/features/admin";
import {
  AuthActionPage,
  AuthGateProvider,
  PasswordResetPage,
  SignInPage,
  SignUpPage,
} from "@/features/auth";
import {
  BrowseListingsPage,
  CreateListingPage,
  EditListingPage,
  ListingDetailsPage,
  MyListingsPage,
} from "@/features/listings";
import {
  ACCEPTABLE_USE_POLICY,
  COOKIE_POLICY,
  PRIVACY_POLICY,
  TERMS_OF_SERVICE,
} from "@/features/legal/legal.constants";
import { PolicyPage } from "@/features/legal/pages/PolicyPage";
import { ProfilePage } from "@/features/profiles/pages/ProfilePage";
import { PublicMemberPage } from "@/features/profiles/pages/PublicMemberPage";
import { AdminOverviewPage } from "@/pages/AdminOverviewPage";
import { ForbiddenPage } from "@/pages/ForbiddenPage";
import { HomePage } from "@/pages/HomePage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { SafetyPage } from "@/pages/SafetyPage";
import { SellerDashboardPage } from "@/pages/SellerDashboardPage";

export const appRouter = createBrowserRouter([
  {
    element: <AuthGateProvider />,
    children: [
      {
        path: "/",
        element: <PublicLayout />,
        children: [
          { index: true, element: <HomePage /> },
          { path: "browse", element: <BrowseListingsPage /> },
          { path: "safety", element: <SafetyPage /> },
          { path: "privacy", element: <PolicyPage policy={PRIVACY_POLICY} /> },
          { path: "terms", element: <PolicyPage policy={TERMS_OF_SERVICE} /> },
          { path: "cookies", element: <PolicyPage policy={COOKIE_POLICY} /> },
          { path: "acceptable-use", element: <PolicyPage policy={ACCEPTABLE_USE_POLICY} /> },
          { path: "forbidden", element: <ForbiddenPage /> },
          {
            element: <ProtectedRoute />,
            children: [
              { path: "dashboard", element: <SellerDashboardPage /> },
              { path: "listings/new", element: <CreateListingPage /> },
              { path: "listings/:listingId/edit", element: <EditListingPage /> },
              { path: "my-listings", element: <MyListingsPage /> },
              { path: "profile", element: <ProfilePage /> },
            ],
          },
          { path: "listings/:listingId", element: <ListingDetailsPage /> },
          { path: "members/:uid", element: <PublicMemberPage /> },
          { path: "*", element: <NotFoundPage /> },
        ],
      },
      {
        path: "/auth",
        element: <AuthLayout />,
        children: [
          { index: true, element: <Navigate to={ROUTES.signIn} replace /> },
          { path: "sign-in", element: <SignInPage /> },
          { path: "sign-up", element: <SignUpPage /> },
          { path: "password-reset", element: <PasswordResetPage /> },
          { path: "action", element: <AuthActionPage /> },
        ],
      },
      {
        element: <AdminRoute />,
        children: [
          {
            element: <AdminLayout />,
            children: [
              { path: "/admin", element: <AdminOverviewPage /> },
              { path: "/admin/reports", element: <ModerationQueuePage /> },
              { path: "/admin/categories", element: <AdminCategoriesPage /> },
            ],
          },
        ],
      },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
