import React from "react";

type ExternalLinkProps = Omit<React.ComponentProps<"a">, "target" | "rel"> & {
  /** Translated "opens in new tab" text for screen readers */
  newTabLabel: string;
};

export default function ExternalLink({ newTabLabel, children, ...props }: ExternalLinkProps) {
  return (
    <a target="_blank" rel="noopener noreferrer" {...props}>
      {children}
      <span className="sr-only"> ({newTabLabel})</span>
    </a>
  );
}
