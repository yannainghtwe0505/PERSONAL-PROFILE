"use client";

import { useState } from "react";
import { toast } from "sonner";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLocale } from "@/lib/i18n/locale-provider";
import { sendToInbox } from "@/lib/send-inbox";

export function CoursesSection() {
  const { dict } = useLocale();
  const section = dict.sections.courses;
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setBusy(true);
    const res = await sendToInbox({ kind: "waitlist", email });
    setBusy(false);
    if (res.error) {
      toast.error(res.error === "network" ? dict.toasts.failed : res.error);
      return;
    }
    toast.success(res.already ? dict.toasts.waitlistAlready : dict.toasts.waitlist);
    setEmail("");
  };

  return (
    <section id="courses" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow={section.eyebrow}
          title={section.title}
          description={section.description}
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {dict.courses.map((course) => (
            <article key={course.id} className="glass rounded-2xl border border-border p-6">
              <Badge variant="outline" className="mb-4">
                {dict.common.comingSoon}
              </Badge>
              <h3 className="text-lg font-semibold">{course.title}</h3>
              <p className="mt-2 text-sm text-muted">{course.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {course.topics.map((topic) => (
                  <Badge key={topic}>{topic}</Badge>
                ))}
              </div>
            </article>
          ))}
        </div>

        <form
          onSubmit={onSubmit}
          className="glass mt-12 flex flex-col gap-4 rounded-2xl border border-border p-6 md:flex-row md:items-end"
        >
          <div className="flex-1">
            <label htmlFor="waitlist-email" className="mb-2 block text-sm font-medium">
              {section.waitlistLabel}
            </label>
            <Input
              id="waitlist-email"
              type="email"
              placeholder="you@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <Button type="submit" disabled={busy}>{dict.common.notifyMe}</Button>
        </form>
      </div>
    </section>
  );
}