import Link from "next/link";
import { GithubIcon, LinkedinIcon } from "@/components/icons/social";
import { Mail } from "lucide-react";
import { siteConfig } from "@/lib/data/site";

const links = [
  { href: siteConfig.github, icon: GithubIcon, label: "GitHub" },
  { href: siteConfig.linkedin, icon: LinkedinIcon, label: "LinkedIn" },
  { href: `mailto:${siteConfig.email}`, icon: Mail, label: "Email" },
];

export function SocialSidebar() {
  return (
    <aside className="fixed bottom-24 left-4 z-40 hidden flex-col gap-3 lg:flex">
      {links.map(({ href, icon: Icon, label }) => (
        <Link
          key={label}
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          aria-label={label}
          className="glass flex h-11 w-11 items-center justify-center rounded-xl border border-border text-muted transition hover:border-brand-400/40 hover:text-brand-300"
        >
          <Icon className="h-4 w-4" />
        </Link>
      ))}
    </aside>
  );
}
