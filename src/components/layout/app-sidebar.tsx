import { Hotel, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { NavLink } from "react-router";
import { useTranslation } from "react-i18next";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { navigationGroups } from "./navigation-config";

type Props = {
  collapsed?: boolean;
  onToggle?: () => void;
  onNavigate?: () => void;
};

export function AppSidebar({
  collapsed = false,
  onToggle,
  onNavigate,
}: Props) {
  const { t, i18n } = useTranslation("navigation");
  const tooltipSide: "left" | "right" =
    i18n.dir() === "rtl" ? "left" : "right";
  const tooltipProps = {
    side: tooltipSide,
    sideOffset: 10,
    align: "center" as const,
    collisionPadding: 12,
  };

  return (
    <div className="flex h-full min-h-0 flex-col bg-sidebar text-sidebar-foreground">
      <div
        className={`flex h-20 shrink-0 items-center gap-3 border-b border-sidebar-border ${
          collapsed ? "justify-center px-2" : "px-5"
        }`}
      >
        <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-sidebar-primary text-sidebar-primary-foreground">
          <Hotel className="size-5" aria-hidden />
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <div className="text-lg font-bold" dir="ltr">
              Royal PMS
            </div>
            <div className="text-xs text-sidebar-foreground/65">
              {t("layout.demo")}
            </div>
          </div>
        )}
      </div>

      <nav
        aria-label={t("layout.menu")}
        className={`min-h-0 flex-1 overflow-y-auto overflow-x-hidden py-4 ${
          collapsed ? "px-2.5" : "px-3"
        }`}
      >
        {navigationGroups.map((group) => (
          <div
            key={group.key}
            className={
              collapsed
                ? "mb-2 border-b border-sidebar-border/70 pb-2 last:mb-0 last:border-0 last:pb-0"
                : "mb-5 last:mb-0"
            }
          >
            {!collapsed && (
              <h2 className="mb-2 px-3 text-xs font-medium text-sidebar-foreground/65">
                {t(`groups.${group.key}`)}
              </h2>
            )}
            <div className="flex flex-col gap-1 ">
              {group.items.map(({ key, to, icon: Icon }) => {
                const link = (
                  <NavLink
                    key={key}
                    to={to}
                    end
                    onClick={onNavigate}
                    aria-label={t(key)}
                    className={({ isActive }) =>
                      `flex items-center rounded-lg text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sidebar-ring ${
                        collapsed
                          ? "mx-auto size-11 shrink-0 justify-center justify-items-center "
                          : "min-h-11 w-full gap-3 px-3"
                      } ${
                        isActive
                          ? "bg-sidebar-primary text-sidebar-primary-foreground"
                          : "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                      }`
                    }
                  >
                    <Icon className="size-5 shrink-0" aria-hidden />
                    {!collapsed && <span className="truncate">{t(key)}</span>}
                  </NavLink>
                );

                return collapsed ? (
                  <Tooltip key={key}>
                    <TooltipTrigger asChild>{link}</TooltipTrigger>
                    <TooltipContent {...tooltipProps}>{t(key)}</TooltipContent>
                  </Tooltip>
                ) : (
                  link
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {onToggle && (
        <div className="shrink-0 border-t border-sidebar-border p-3">
          {collapsed ? (
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  onClick={onToggle}
                  aria-label={t("layout.expand")}
                  aria-expanded={false}
                  className="mx-auto flex size-11 items-center justify-center rounded-lg transition-colors hover:bg-sidebar-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sidebar-ring"
                >
                  <PanelLeftOpen
                    className="size-5 shrink-0 rtl:rotate-180"
                    aria-hidden
                  />
                </button>
              </TooltipTrigger>
              <TooltipContent {...tooltipProps}>
                {t("layout.expand")}
              </TooltipContent>
            </Tooltip>
          ) : (
            <button
              type="button"
              onClick={onToggle}
              aria-label={t("layout.collapse")}
              aria-expanded
              className="flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-sm transition-colors hover:bg-sidebar-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sidebar-ring"
            >
              <PanelLeftClose
                className="size-5 shrink-0 rtl:rotate-180"
                aria-hidden
              />
              {t("layout.collapse")}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
