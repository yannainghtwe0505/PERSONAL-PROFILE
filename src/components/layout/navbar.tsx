"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/data/site";
import { useLocale } from "@/lib/i18n/locale-provider";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/features/theme-toggle";
import { CommandPalette } from "@/components/features/command-palette";
import { LanguageSwitch } from "@/components/features/language-switch";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { dict } = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all",
        scrolled ? "border-border bg-background/80 backdrop-blur-xl" : "border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-3">
        {/* Plain <a>: the MangByte dashboard is a different app on the same domain, outside /portfolio. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/" title="Back to MangByte" className="flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-xs text-muted transition hover:text-foreground">
          <span className="flex h-4 w-4 items-center justify-center rounded bg-foreground text-[9px] font-bold text-background">M</span>
          <span className="hidden md:inline">MangByte</span>
        </a>
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent text-sm text-white">
            YN
          </span>
          <span className="hidden sm:inline">{siteConfig.name}</span>
        </Link>
        </div>

        <nav className="hidden items-center gap-6 lg:flex">
          {dict.site.nav.slice(0, 7).map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-muted transition hover:text-foreground">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <LanguageSwitch />
          <CommandPalette />
          <ThemeToggle />
          <Button asChild size="sm">
            <Link href="#contact">{dict.common.hireMe}</Link>
          </Button>
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-border bg-background px-4 py-4 md:hidden">
          <div className="mb-4 flex justify-end">
            <LanguageSwitch />
          </div>
          <div className="flex flex-col gap-3">
            {dict.site.nav.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="text-sm">
                {item.label}
              </Link>
            ))}
            <Button asChild>
              <Link href="#contact" onClick={() => setOpen(false)}>
                {dict.common.hireMe}
              </Link>
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
