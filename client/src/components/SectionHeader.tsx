import { ArrowRight } from 'lucide-react';
import { Link } from 'wouter';

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
  align?: 'left' | 'center';
};

export default function SectionHeader({
  eyebrow,
  title,
  description,
  actionLabel,
  actionHref,
  align = 'left',
}: SectionHeaderProps) {
  return (
    <div className={`section-header ${align === 'center' ? 'section-header-center' : ''}`}>
      <div>
        {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
        <h2 className="section-title">{title}</h2>
        {description && <p className="section-description">{description}</p>}
      </div>
      {actionLabel && actionHref && (
        <Link href={actionHref} className="section-action">
          {actionLabel}
          <ArrowRight size={18} />
        </Link>
      )}
    </div>
  );
}
