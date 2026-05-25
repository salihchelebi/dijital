import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'wouter';
import { withImageFallback } from '@/lib/assets';

interface CategoryCardProps {
  id?: string;
  name: string;
  icon?: ReactNode;
  description: string;
  productCount: number;
  href: string;
  gradient?: string;
  assetImage?: string;
}

export default function CategoryCard({
  name,
  icon,
  description,
  productCount,
  href,
  assetImage,
}: CategoryCardProps) {
  return (
    <Link href={href} className="category-card group" aria-label={`${name} kategorisine git`}>
      <div className="category-visual">
        {assetImage ? (
          <img
            src={assetImage}
            alt={name}
            className="category-image"
            loading="lazy"
            decoding="async"
            onError={withImageFallback}
          />
        ) : (
          <div className="category-emoji">{icon}</div>
        )}
      </div>
      <div className="category-content">
        <h3>{name}</h3>
        <p>{description}</p>
        <div className="category-footer">
          <span>{productCount.toLocaleString('tr-TR')}+ ürün</span>
          <span className="category-arrow"><ArrowRight size={16} /></span>
        </div>
      </div>
    </Link>
  );
}
