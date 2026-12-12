
import { useTranslation } from "react-i18next";
import { LoaderCircle } from "lucide-react";

export function PageLoader() {
  const { t } = useTranslation("common");

  return (
    <div
      role="status"
      className="flex min-h-[40vh] flex-col items-center justify-center gap-3"
    >
      <LoaderCircle
        className="size-8 animate-spin text-primary"
        aria-hidden="true"
      />

      <span className="text-sm text-muted-foreground">
        {t("status.loading")}
      </span>
    </div>
  );
}
