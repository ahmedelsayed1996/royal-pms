
import { Outlet } from "react-router";

import { ThemeToggle } from "@/components/shared/theme-toggle";

import { APP_NAME } from "@/constants/app";

export function DashboardLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center justify-between border-b bg-card px-4 sm:px-6">
        <span className="text-lg font-bold text-foreground">
          {APP_NAME}
        </span>

        <ThemeToggle />
      </header>

      <main className="min-w-0 flex-1 p-4 sm:p-6">
        <Outlet />
      </main>
    </div>
  );
}
