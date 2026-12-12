
import { useLayoutEffect, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { Direction } from "radix-ui";

type LocalizationProviderProps = {
  children: ReactNode;
};

export function LocalizationProvider({
  children,
}: LocalizationProviderProps) {
  const { i18n } = useTranslation();

  const language =
    i18n.resolvedLanguage ?? i18n.language ?? "ar";

  const direction = i18n.dir(language);

  useLayoutEffect(() => {
    const root = document.documentElement;

    root.lang = language;
    root.dir = direction;
  }, [language, direction]);

  return (
    <Direction.Provider dir={direction}>
      {children}
    </Direction.Provider>
  );
}
