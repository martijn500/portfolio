import React from "react";
import { cn } from "@/lib/utils";

type PaperNetProps = React.ComponentProps<"article"> & {
  /** Classes for the printed face, e.g. its background colour */
  faceClassName?: string;
};

/** A cut-out sheet: a printed face with a dashed fold line and a white glue tab on every side. */
export default function PaperNet({ className, faceClassName, children, ...props }: PaperNetProps) {
  return (
    <article className={cn("paper-net", className)} {...props}>
      <span aria-hidden="true" className="paper-tab paper-tab-top" />
      <span aria-hidden="true" className="paper-tab paper-tab-right" />
      <span aria-hidden="true" className="paper-tab paper-tab-bottom" />
      <span aria-hidden="true" className="paper-tab paper-tab-left" />
      <div className={cn("paper-face", faceClassName)}>{children}</div>
    </article>
  );
}
