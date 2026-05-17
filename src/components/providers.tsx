"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import { Toaster } from "sonner";
import { LocaleProvider } from "@/lib/i18n/locale-provider";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="dark" enableSystem>
      <LocaleProvider>
        {children}
        <Toaster richColors position="bottom-right" />
      </LocaleProvider>
    </NextThemesProvider>
  );
}
