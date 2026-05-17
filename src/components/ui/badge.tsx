import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "outline" | "brand";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium",
        variant === "default" && "bg-surface-hover text-foreground",
        variant === "outline" && "border border-border text-muted",
        variant === "brand" && "bg-brand-500/15 text-brand-600 border border-brand-500/30",
        className
      )}
      {...props}
    />
  );
}
