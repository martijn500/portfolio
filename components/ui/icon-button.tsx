import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

type IconButtonProps = React.ComponentPropsWithoutRef<"button"> & {
  asChild?: boolean;
};

export default function IconButton({ className, asChild = false, ...props }: IconButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      {...(props as any)}
      className={cn(
        "inline-flex size-11 items-center justify-center bg-transparent hover:bg-ink/10 transition-colors",
        className
      )}
    />
  );
}

export { IconButton };
