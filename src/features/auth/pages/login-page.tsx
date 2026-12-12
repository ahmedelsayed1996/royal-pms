import { useTranslation } from "react-i18next";
import { LoginForm } from "../components/login-form";
export default function LoginPage() {
  const { t } = useTranslation("auth");
  return (
    <section className="space-y-6">
      <header className="space-y-1.5">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          {t("welcome")}
        </h1>
        <p className="max-w-md text-sm leading-6 text-muted-foreground">
          {t("subtitle")}
        </p>
      </header>
      <LoginForm />
      <p className="border-t pt-4 text-center text-xs leading-5 text-muted-foreground">
        {t("help")}
      </p>
    </section>
  );
}
