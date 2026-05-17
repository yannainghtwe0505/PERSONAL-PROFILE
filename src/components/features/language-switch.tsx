"use client";

import { useLocale } from "@/lib/i18n/locale-provider";
import type { Locale } from "@/lib/i18n/types";
import { cn } from "@/lib/utils";

const options: { value: Locale; label: string }[] = [
  { value: "en", label: "EN" },
  { value: "ja", label: "JA" },
];

export function LanguageSwitch() {
  const { locale, setLocale } = useLocale();

  return (
    <div
      className="flex items-center rounded-xl border border-border bg-surface p-0.5"
      role="group"
      aria-label="Language"
    >
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => setLocale(opt.value)}
          className={cn(
            "rounded-lg px-2.5 py-1.5 text-xs font-medium transition",
            locale === opt.value
              ? "bg-brand-500/15 text-brand-600 font-semibold"
              : "text-muted hover:text-foreground"
          )}
          aria-pressed={locale === opt.value}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}