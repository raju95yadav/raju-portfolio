import type { ReactNode } from "react";

interface SkillBadgeProps {
  icon: ReactNode;
  label: string;
}

export function SkillBadge({ icon, label }: SkillBadgeProps) {
  return (
    <span className="skill-badge">
      <span className="skill-badge__icon" aria-hidden="true">
        {icon}
      </span>
      <span>{label}</span>
    </span>
  );
}
