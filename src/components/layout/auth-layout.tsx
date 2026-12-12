
import { Outlet } from "react-router";

import { ThemeToggle } from "@/components/shared/theme-toggle";

export function AuthLayout() {
  return (
    <main className="relative flex min-h-screen items-center justify-center bg-background p-4 sm:p-6">
      <div className="absolute end-6 top-6">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-md">
        <Outlet />
      </div>
    </main>
  );
}

