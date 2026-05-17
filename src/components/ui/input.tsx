import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "flex h-11 w-full rounded-xl border border-border bg-surface px-4 text-sm outline-none transition focus:border-brand-400/50 focus:ring-2 focus:ring-brand-400/20",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";
