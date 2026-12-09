interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ eyebrow, title, subtitle }: SectionHeaderProps) {
  return (
    <header className="section-header">
      <div className="section-header__left">
        <p className="eyebrow">{eyebrow ?? `Portfolio / ${title}`}</p>
        <h2 className="section__title">{title}</h2>
      </div>
      {subtitle && <p className="section__subtitle">{subtitle}</p>}
    </header>
  );
}
