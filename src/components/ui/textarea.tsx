import * as React from "react";
import { cn } from "@/lib/utils";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "flex min-h-32 w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none transition focus:border-brand-400/50 focus:ring-2 focus:ring-brand-400/20",
      className
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";
