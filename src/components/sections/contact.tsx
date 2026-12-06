"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/social";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/lib/data/site";
import { useLocale } from "@/lib/i18n/locale-provider";
import { sendToInbox } from "@/lib/send-inbox";

export function ContactSection() {
  const { dict } = useLocale();
  const section = dict.sections.contact;
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [busy, setBusy] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const res = await sendToInbox({ kind: "contact", ...form });
    setBusy(false);
    if (res.error) {
      toast.error(res.error === "network" ? dict.toasts.failed : res.error);
      return;
    }
    toast.success(dict.toasts.contact);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow={section.eyebrow}
          title={section.title}
          description={section.description}
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="glass rounded-3xl border border-border p-8">
            <h3 className="text-lg font-semibold">{section.connectTitle}</h3>
            <div className="mt-6 space-y-4 text-sm">
              <Link href={`mailto:${siteConfig.email}`} className="flex items-center gap-3 text-muted hover:text-foreground">
                <Mail className="h-4 w-4" /> {siteConfig.email}
              </Link>
              <Link href={siteConfig.linkedin} target="_blank" className="flex items-center gap-3 text-muted hover:text-foreground">
                <LinkedinIcon className="h-4 w-4" /> LinkedIn
              </Link>
              <Link href={siteConfig.github} target="_blank" className="flex items-center gap-3 text-muted hover:text-foreground">
                <GithubIcon className="h-4 w-4" /> GitHub
              </Link>
            </div>
          </div>

          <form onSubmit={onSubmit} className="glass rounded-3xl border border-border p-8">
            <div className="grid gap-4">
              <Input
                placeholder={dict.common.namePlaceholder}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
              <Input
                type="email"
                placeholder={dict.common.emailPlaceholder}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
              <Textarea
                placeholder={dict.common.messagePlaceholder}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
              />
              <Button type="submit" size="lg" disabled={busy}>
                {dict.common.sendMessage}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
