
import { lazy } from "react";

// Authentication
export const LoginPage = lazy(
  () => import("@/features/auth/pages/login-page")
);

// Hotel Operations
export const DashboardPage = lazy(
  () => import("@/features/dashboard/pages/dashboard-page")
);

export const RoomsPage = lazy(
  () => import("@/features/rooms/pages/rooms-page")
);

export const GuestsPage = lazy(
  () => import("@/features/guests/pages/guests-page")
);

export const ReservationsPage = lazy(
  () => import("@/features/reservations/pages/reservations-page")
);

export const HousekeepingPage = lazy(
  () => import("@/features/housekeeping/pages/housekeeping-page")
);

// Financial Management
export const FinancePage = lazy(
  () => import("@/features/finance/pages/finance-page")
);

export const ExpensesPage = lazy(
  () => import("@/features/expenses/pages/expenses-page")
);

export const ReportsPage = lazy(
  () => import("@/features/reports/pages/reports-page")
);

// System Management
export const UsersPage = lazy(
  () => import("@/features/users/pages/users-page")
);

export const SettingsPage = lazy(
  () => import("@/features/settings/pages/settings-page")
);
