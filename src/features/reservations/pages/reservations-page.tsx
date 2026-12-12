import { useTranslation } from "react-i18next";

export default function ReservationsPage() {
  const { t } = useTranslation(["common", "navigation"]);

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold text-foreground">
        {t("navigation:reservations")}
      </h1>
    </section>
  );
}
