
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { ThemeProvider } from "@/app/providers/theme-provider";
import { LocalizationProvider } from "@/app/providers/localization-provider";

import "@/lib/i18n";
import "./index.css";

import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LocalizationProvider>
      <ThemeProvider
        defaultTheme="system"
        storageKey="royal-pms-theme"
      >
        <App />
      </ThemeProvider>
    </LocalizationProvider>
  </StrictMode>
);
