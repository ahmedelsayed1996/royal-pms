
export const ROUTES = {
  ROOT: "/",

  // Authentication
  LOGIN: "/login",

  // Hotel Operations
  DASHBOARD: "/dashboard",
  ROOMS: "/rooms",
  GUESTS: "/guests",
  RESERVATIONS: "/reservations",
  HOUSEKEEPING: "/housekeeping",

  // Financial Management
  FINANCE: "/finance",
  EXPENSES: "/expenses",
  REPORTS: "/reports",

  // System Management
  USERS: "/users",
  SETTINGS: "/settings",

  // Error Pages
  FORBIDDEN: "/403",
  NOT_FOUND: "*",
} as const;

export type AppRoute =
  (typeof ROUTES)[keyof typeof ROUTES];
