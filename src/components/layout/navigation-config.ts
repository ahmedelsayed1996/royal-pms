import { LayoutDashboard, BedDouble, Users, CalendarDays, Sparkles, Wallet, Receipt, ChartNoAxesCombined, ShieldCheck, Settings } from "lucide-react";
import { ROUTES } from "@/constants/routes";
export const navigationGroups = [
  { key: "operations", items: [
    { key: "dashboard", to: ROUTES.DASHBOARD, icon: LayoutDashboard },
    { key: "rooms", to: ROUTES.ROOMS, icon: BedDouble },
    { key: "guests", to: ROUTES.GUESTS, icon: Users },
    { key: "reservations", to: ROUTES.RESERVATIONS, icon: CalendarDays },
    { key: "housekeeping", to: ROUTES.HOUSEKEEPING, icon: Sparkles },
  ] },
  { key: "financial", items: [
    { key: "finance", to: ROUTES.FINANCE, icon: Wallet },
    { key: "expenses", to: ROUTES.EXPENSES, icon: Receipt },
    { key: "reports", to: ROUTES.REPORTS, icon: ChartNoAxesCombined },
  ] },
  { key: "system", items: [
    { key: "users", to: ROUTES.USERS, icon: ShieldCheck },
    { key: "settings", to: ROUTES.SETTINGS, icon: Settings },
  ] },
] as const;
