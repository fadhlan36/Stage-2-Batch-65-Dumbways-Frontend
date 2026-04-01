import * as React from "react";
import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline";
  size?: "sm" | "md";
};

export function Button({
  className,
  variant = "default",
  size = "md",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "rounded-md text-sm font-medium transition disabled:opacity-50",
        variant === "default" && "bg-black text-white hover:opacity-80",
        variant === "outline" &&
          "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50",
        size === "sm" && "px-3 py-1.5",
        size === "md" && "px-4 py-2",
        className,
      )}
      {...props}
    />
  );
}
