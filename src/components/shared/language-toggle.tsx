import { Languages } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
export function LanguageToggle() {
  const { t, i18n } = useTranslation("auth");
  const next = i18n.resolvedLanguage === "ar" ? "en" : "ar";
  return <Button type="button" variant="outline" aria-label={t("language")} onClick={() => { void i18n.changeLanguage(next); }}><Languages className="size-4" aria-hidden/><span dir="ltr">{next.toUpperCase()}</span></Button>;
}
