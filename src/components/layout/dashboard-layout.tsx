import { Suspense, useState } from "react";
import { Outlet } from "react-router";
import { useTranslation } from "react-i18next";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { PageLoader } from "@/components/shared/page-loader";
import { AppSidebar } from "./app-sidebar";
import { AppHeader } from "./app-header";
const SIDEBAR_KEY = "royal-pms-sidebar-collapsed";
function readCollapsed() { try { return localStorage.getItem(SIDEBAR_KEY) === "true"; } catch { return false; } }
export function DashboardLayout() {
  const { t, i18n } = useTranslation("navigation");
  const [collapsed, setCollapsed] = useState(readCollapsed);
  const [mobileOpen, setMobileOpen] = useState(false);
  const direction = i18n.dir();
  function toggleSidebar() {
    const next = !collapsed;
    setCollapsed(next);
    try { localStorage.setItem(SIDEBAR_KEY, String(next)); } catch { /* storage unavailable */ }
  }
  return (
    <TooltipProvider>
      <div className="flex min-h-dvh bg-background">
        <aside className={`sticky top-0 hidden h-dvh shrink-0 lg:block ${collapsed ? "w-[72px]" : "w-[260px]"}`}><AppSidebar collapsed={collapsed} onToggle={toggleSidebar} /></aside>
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetContent side={direction === "rtl" ? "right" : "left"} className="w-[min(300px,85vw)] gap-0 border-0 bg-sidebar p-0 text-sidebar-foreground lg:hidden" aria-describedby={undefined}>
            <SheetTitle className="sr-only">{t("layout.menu")}</SheetTitle>
            <AppSidebar onNavigate={() => setMobileOpen(false)} />
          </SheetContent>
        </Sheet>
        <div className="flex min-w-0 flex-1 flex-col">
          <AppHeader onMenu={() => setMobileOpen(true)} />
          <main id="main-content" className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8"><Suspense fallback={<PageLoader />}><Outlet /></Suspense></main>
        </div>
      </div>
    </TooltipProvider>
  );
}
