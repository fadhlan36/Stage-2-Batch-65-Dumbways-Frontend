import * as React from "react";
import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({ className, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "rounded-md bg-black px-4 py-2 text-sm font-medium text-white transition hover:opacity-80 disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}
