import React from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  id?: string;
  className?: string;
  children: React.ReactNode;
};

export default function SectionHeading({ id, className, children }: SectionHeadingProps) {
  return (
    <h2 id={id} className={cn("text-[clamp(2.375rem,6.6vw,6rem)] leading-[0.92]", className)}>
      {children}
    </h2>
  );
}
