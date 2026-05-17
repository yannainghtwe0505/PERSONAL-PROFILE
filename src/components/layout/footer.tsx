"use client";

import Link from "next/link";
import { siteConfig } from "@/lib/data/site";
import { useLocale } from "@/lib/i18n/locale-provider";

export function Footer() {
  const { dict } = useLocale();

  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 md:flex-row md:items-center md:justify-between md:px-6">
        <div>
          <p className="font-semibold">{siteConfig.name}</p>
          <p className="mt-1 text-sm text-muted">{dict.site.title}</p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-muted">
          {dict.site.nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-foreground">
              {item.label}
            </Link>
          ))}
        </div>
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} {siteConfig.name}. {dict.common.rightsReserved}
        </p>
      </div>
    </footer>
  );
}
