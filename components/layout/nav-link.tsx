import React from "react";
import { cn } from "@/lib/utils";

type NavLinkProps = {
  href: string;
  isActive: boolean;
  children: React.ReactNode;
};

export default function NavLink({ href, isActive, children }: NavLinkProps) {
  return (
    <a
      href={href}
      aria-current={isActive ? "true" : undefined}
      className={cn(
        "px-3 py-2.5 font-semibold decoration-3 underline-offset-8 hover:underline",
        isActive && "underline"
      )}
    >
      {children}
    </a>
  );
}
