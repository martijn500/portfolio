import * as React from "react";
import { cn } from "@/lib/utils";

/** Small paper label */
export function Badge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="badge"
      className={cn(
        "inline-flex w-fit border-2 border-dashed border-ink px-3 py-1.5 text-[0.9375rem] font-medium",
        className
      )}
      {...props}
    />
  );
}
