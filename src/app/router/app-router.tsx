
import { Suspense } from "react";
import {
  createBrowserRouter,
  Navigate,
} from "react-router";

import { ROUTES } from "@/constants/routes";

import { AuthLayout } from "@/components/layout/auth-layout";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { PageLoader } from "@/components/shared/page-loader";

import {
  LoginPage,
  DashboardPage,
  RoomsPage,
  GuestsPage,
  ReservationsPage,
  HousekeepingPage,
  FinancePage,
  ExpensesPage,
  ReportsPage,
  UsersPage,
  SettingsPage,
} from "./lazy-pages";

export const appRouter = createBrowserRouter([
  {
    path: ROUTES.ROOT,
    element: <Navigate to={ROUTES.LOGIN} replace />,
  },

  // Public Routes
  {
    element: (
      <Suspense fallback={<PageLoader />}>
        <AuthLayout />
      </Suspense>
    ),
    children: [
      {
        path: ROUTES.LOGIN,
        element: <LoginPage />,
      },
    ],
  },

  // Dashboard Routes
  {
    element: (
      <Suspense fallback={<PageLoader />}>
        <DashboardLayout />
      </Suspense>
    ),
    children: [
      {
        path: ROUTES.DASHBOARD,
        element: <DashboardPage />,
      },
      {
        path: ROUTES.ROOMS,
        element: <RoomsPage />,
      },
      {
        path: ROUTES.GUESTS,
        element: <GuestsPage />,
      },
      {
        path: ROUTES.RESERVATIONS,
        element: <ReservationsPage />,
      },
      {
        path: ROUTES.HOUSEKEEPING,
        element: <HousekeepingPage />,
      },
      {
        path: ROUTES.FINANCE,
        element: <FinancePage />,
      },
      {
        path: ROUTES.EXPENSES,
        element: <ExpensesPage />,
      },
      {
        path: ROUTES.REPORTS,
        element: <ReportsPage />,
      },
      {
        path: ROUTES.USERS,
        element: <UsersPage />,
      },
      {
        path: ROUTES.SETTINGS,
        element: <SettingsPage />,
      },
    ],
  },

  // Temporary fallback
  {
    path: ROUTES.NOT_FOUND,
    element: <Navigate to={ROUTES.LOGIN} replace />,
  },
]);
