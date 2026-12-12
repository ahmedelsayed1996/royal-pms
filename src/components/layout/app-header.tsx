import { Menu, LogOut, UserRound, ChevronDown } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { LanguageToggle } from "@/components/shared/language-toggle";
import { ROUTES } from "@/constants/routes";
import { navigationGroups } from "./navigation-config";

export function AppHeader({ onMenu }: { onMenu: () => void }) {
  const { t } = useTranslation("navigation");
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const current = navigationGroups.flatMap(group => [...group.items]).find(item => item.to === pathname);
  return (
    <header className="sticky top-0 z-30 flex min-h-16 shrink-0 items-center justify-between gap-2 border-b bg-card px-3 sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <Button type="button" variant="outline" size="icon" className="lg:hidden" onClick={onMenu} aria-label={t("layout.menu")}><Menu className="size-5" aria-hidden /></Button>
        <nav aria-label={t("layout.home")} className="hidden min-w-0 items-center gap-2 text-sm sm:flex"><Link to={ROUTES.DASHBOARD} className="text-muted-foreground hover:text-foreground">{t("layout.home")}</Link><span aria-hidden className="text-muted-foreground">/</span><span aria-current="page" className="truncate font-medium">{t(current?.key ?? "dashboard")}</span></nav>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <LanguageToggle /><ThemeToggle />
        <span className="mx-1 hidden h-8 w-px bg-border sm:block" aria-hidden />
        <DropdownMenu><DropdownMenuTrigger asChild><Button variant="ghost" className="h-11 gap-2 px-1 sm:px-2" aria-label={t("layout.account")}><Avatar className="size-8"><AvatarFallback className="bg-accent text-accent-foreground"><UserRound className="size-4" aria-hidden /></AvatarFallback></Avatar><span className="hidden text-start md:block"><span className="block text-sm font-medium">{t("layout.user")}</span><span className="block text-xs text-muted-foreground">{t("layout.demo")}</span></span><ChevronDown className="hidden size-4 md:block" aria-hidden /></Button></DropdownMenuTrigger><DropdownMenuContent align="end"><DropdownMenuItem onSelect={() => navigate(ROUTES.LOGIN, {replace:true})}><LogOut className="size-4" aria-hidden />{t("layout.logout")}</DropdownMenuItem></DropdownMenuContent></DropdownMenu>
      </div>
    </header>
  );
}
