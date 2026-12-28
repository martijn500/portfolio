import NavLink from "@/components/layout/nav-link";
import type { NavSection } from "./navigation";

type DesktopNavProps = {
  sections: NavSection[];
  activeSection: string;
};

export function DesktopNav({ sections, activeSection }: DesktopNavProps) {
  return (
    <ul className="flex items-center">
      {sections.map((section) => (
        <li key={section.id} className="flex">
          <NavLink href={`#${section.id}`} isActive={activeSection === section.id}>
            {section.label}
          </NavLink>
        </li>
      ))}
    </ul>
  );
}
