import { Outlet } from "react-router";
import { useTranslation } from "react-i18next";
import { Hotel } from "lucide-react";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { LanguageToggle } from "@/components/shared/language-toggle";
const COPYRIGHT_YEAR = new Date().getFullYear();

export function AuthLayout() {
  const { t } = useTranslation("auth");
  return (
    <main className="grid min-h-dvh bg-background lg:grid-cols-[minmax(420px,40fr)_minmax(0,60fr)]">
      <section className="flex min-w-0 flex-col px-6 py-5 sm:px-10 lg:px-12">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-semibold"><Hotel className="size-6 text-royal-gold" aria-hidden /> <span dir="ltr">Royal PMS</span></div>
          <div className="flex gap-2"><LanguageToggle /><ThemeToggle /></div>
        </div>
        <div className="flex flex-1 items-center justify-center py-8 sm:py-10"><div className="w-full max-w-md"><Outlet /></div></div>
        <footer
          className="text-center text-xs text-muted-foreground"
          dir="ltr"
        >
          © {COPYRIGHT_YEAR} Royal PMS
        </footer>
      </section>
      <aside className="relative hidden min-h-full overflow-hidden bg-royal-navy lg:flex lg:items-end" aria-label={t("brand")}>
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'linear-gradient(180deg, rgba(24,33,47,.12), rgba(24,33,47,.85)), url("/images/royal-login.webp")' }} />
        <div className="relative z-10 p-12 text-white xl:p-16"><div className="mb-5 h-1 w-12 rounded-full bg-royal-gold" /><h2 className="text-4xl font-semibold leading-tight xl:text-5xl">{t("brand")}</h2><p className="mt-4 text-lg text-white/80">{t("brandDescription")}</p></div>
      </aside>
    </main>
  );
}
