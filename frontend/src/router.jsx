import { createBrowserRouter } from "react-router-dom";
import LandingPage from "@/pages/landing";
import AuthPage from "@/pages/auth";
import VerifyOTPPage from "@/pages/verify-otp";
import BrowsePage from "@/pages/browse";
import ItemDetailPage from "@/pages/item-detail";
import AppLayout from "@/pages/app-layout";
import DashboardPage from "@/pages/dashboard";
import AddItemPage from "@/pages/add-item";
import SwapsListPage from "@/pages/swaps-list";
import SwapDetailPage from "@/pages/swap-detail";
import TrustProfilePage from "@/pages/trust-profile";
import SustainabilityPage from "@/pages/sustainability";
import AdminLayout from "@/pages/admin-layout";
import AdminIndexPage from "@/pages/admin-index";
import AdminUsersPage from "@/pages/admin-users";
import NotFoundPage from "@/pages/not-found";
import AuthSuccessPage from "@/pages/auth-success";

export const router = createBrowserRouter([
  { path: "/", element: <LandingPage /> },
  { path: "/auth", element: <AuthPage /> },
  { path: "/auth/success", element: <AuthSuccessPage /> },
  { path: "/verify-otp", element: <VerifyOTPPage /> },
  { path: "/browse", element: <BrowsePage /> },
  { path: "/items/:itemId", element: <ItemDetailPage /> },
  {
    element: <AppLayout />,
    children: [
      { path: "/dashboard", element: <DashboardPage /> },
      { path: "/add-item", element: <AddItemPage /> },
      { path: "/swaps", element: <SwapsListPage /> },
      { path: "/swaps/:swapId", element: <SwapDetailPage /> },
      { path: "/trust/:userId", element: <TrustProfilePage /> },
      { path: "/sustainability", element: <SustainabilityPage /> },
    ],
  },
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      { index: true, element: <AdminIndexPage /> },
      { path: "users", element: <AdminUsersPage /> },
    ],
  },
  { path: "*", element: <NotFoundPage /> },
]);
