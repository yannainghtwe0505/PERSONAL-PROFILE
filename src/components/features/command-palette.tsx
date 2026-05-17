"use client";

import { useEffect, useState } from "react";
import { Command } from "cmdk";
import { Mail, Search } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/social";
import { siteConfig } from "@/lib/data/site";
import { useLocale } from "@/lib/i18n/locale-provider";
import { Dialog, DialogContent } from "@/components/ui/dialog";

export function CommandPalette() {
  const { dict } = useLocale();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
  <>
    <button
      onClick={() => setOpen(true)}
      className="hidden items-center gap-2 rounded-xl border border-border bg-surface px-3 py-2 text-sm text-muted md:flex"
    >
      <Search className="h-4 w-4" />
      {dict.common.search}
      <kbd className="rounded bg-surface-hover px-1.5 py-0.5 text-xs">Ctrl K</kbd>
    </button>

    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="overflow-hidden p-0">
        <Command className="bg-transparent">
          <Command.Input placeholder={dict.commandPalette.searchPlaceholder} className="h-12 border-b border-border bg-transparent px-4 outline-none" />
          <Command.List className="max-h-80 overflow-auto p-2">
            <Command.Empty className="p-4 text-sm text-muted">{dict.common.noResults}</Command.Empty>
            <Command.Group heading={dict.common.navigate}>
              {dict.site.nav.map((item) => (
                <Command.Item
                  key={item.href}
                  onSelect={() => {
                    setOpen(false);
                    if (item.href.startsWith("#")) {
                      document.querySelector(item.href)?.scrollIntoView({ behavior: "smooth" });
                    } else {
                      window.location.href = item.href;
                    }
                  }}
                  className="cursor-pointer rounded-lg px-3 py-2 text-sm aria-selected:bg-surface-hover"
                >
                  {item.label}
                </Command.Item>
              ))}
            </Command.Group>
            <Command.Group heading={dict.common.links}>
              <Command.Item onSelect={() => window.open(siteConfig.github, "_blank")} className="cursor-pointer rounded-lg px-3 py-2 text-sm aria-selected:bg-surface-hover">
                <GithubIcon className="mr-2 inline h-4 w-4" /> GitHub
              </Command.Item>
              <Command.Item onSelect={() => window.open(siteConfig.linkedin, "_blank")} className="cursor-pointer rounded-lg px-3 py-2 text-sm aria-selected:bg-surface-hover">
                <LinkedinIcon className="mr-2 inline h-4 w-4" /> LinkedIn
              </Command.Item>
              <Command.Item onSelect={() => (window.location.href = `mailto:${siteConfig.email}`)} className="cursor-pointer rounded-lg px-3 py-2 text-sm aria-selected:bg-surface-hover">
                <Mail className="mr-2 inline h-4 w-4" /> Email
              </Command.Item>
            </Command.Group>
          </Command.List>
        </Command>
      </DialogContent>
    </Dialog>
  </>
  );
}
