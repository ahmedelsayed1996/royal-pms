import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, LoaderCircle, Mail, LockKeyhole } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { ROUTES } from "@/constants/routes";
import { loginSchema, type LoginValues } from "../schemas/login-schema";
import { DEMO_ACCOUNT, mockSignIn } from "../services/mock-auth";

export function LoginForm() {
  const { t } = useTranslation("auth");
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);
  const {
    register,
    control,
    handleSubmit,
    reset,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "", remember: false },
  });
  async function onSubmit(values: LoginValues) {
    clearErrors("root");
    try {
      if (!(await mockSignIn(values))) {
        setError("root", { message: "invalidCredentials" });
        return;
      }
      navigate(ROUTES.DASHBOARD, { replace: true });
    } catch {
      setError("root", { message: "unexpected" });
    }
  }
  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="email">{t("email")}</Label>
        <div className="relative">
          <Mail
            className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <Input
            id="email"
            type="email"
            dir="ltr"
            autoComplete="username"
            placeholder="name@royalhotel.com"
            className="h-10 ps-10 pe-10 text-start"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
        </div>
        {errors.email && (
          <p id="email-error" role="alert" className="text-xs text-destructive">
            {t(errors.email.message ?? "invalidEmail")}
          </p>
        )}
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="password">{t("password")}</Label>
        <div className="relative">
          <LockKeyhole
            className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <Input
            id="password"
            type={visible ? "text" : "password"}
            dir="ltr"
            autoComplete="current-password"
            className="h-10 px-10"
            aria-invalid={!!errors.password}
            aria-describedby={errors.password ? "password-error" : undefined}
            {...register("password")}
          />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="absolute end-1 top-1/2 -translate-y-1/2"
            aria-label={t(visible ? "hide" : "show")}
            onClick={() => setVisible(!visible)}
          >
            {visible ? <EyeOff aria-hidden /> : <Eye aria-hidden />}
          </Button>
        </div>
        {errors.password && (
          <p
            id="password-error"
            role="alert"
            className="text-xs text-destructive"
          >
            {t(errors.password.message ?? "requiredPassword")}
          </p>
        )}
      </div>
      <Controller
        name="remember"
        control={control}
        render={({ field }) => (
          <div className="flex items-center gap-2">
            <Checkbox
              id="remember"
              checked={field.value}
              onCheckedChange={(checked) => field.onChange(checked === true)}
              disabled
            />
            <Label htmlFor="remember" className="text-muted-foreground">
              {t("remember")}
            </Label>
          </div>
        )}
      />
      {errors.root?.message && (
        <p
          role="alert"
          className="rounded-lg border border-destructive/30 p-3 text-sm text-destructive"
        >
          {t(errors.root.message)}
        </p>
      )}
      <Button
        type="submit"
        disabled={isSubmitting}
        className="h-10 w-full font-semibold"
      >
        {isSubmitting && (
          <LoaderCircle className="size-4 animate-spin" aria-hidden />
        )}
        {t(isSubmitting ? "submitting" : "submit")}
      </Button>
      <div className="space-y-2 border-t pt-3 text-center">
        <p className="text-xs text-muted-foreground">{t("demo")}</p>
        <Button
          type="button"
          variant="outline"
          disabled={isSubmitting}
          className="w-full"
          onClick={() => reset({ ...DEMO_ACCOUNT, remember: false })}
        >
          {t("demoAccount")}
        </Button>
      </div>
    </form>
  );
}
