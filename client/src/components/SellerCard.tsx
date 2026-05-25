import { CheckCircle2, Clock3, Star, Store } from 'lucide-react';
import { Link } from 'wouter';
import { withImageFallback } from '@/lib/assets';

export type SellerCardProps = {
  id: string;
  name: string;
  rating: number;
  sales: number;
  avgDeliveryTime: string;
  badges: string[];
  avatarImage: string;
  href?: string;
};

function badgeClass(label: string) {
  const lower = label.toLocaleLowerCase('tr-TR');
  if (lower.includes('premium')) return 'seller-badge seller-badge-premium';
  if (lower.includes('hızlı')) return 'seller-badge seller-badge-fast';
  if (lower.includes('otomatik')) return 'seller-badge seller-badge-auto';
  return 'seller-badge seller-badge-verified';
}

export default function SellerCard({
  id,
  name,
  rating,
  sales,
  avgDeliveryTime,
  badges,
  avatarImage,
  href,
}: SellerCardProps) {
  const inner = (
    <>
      <div className="seller-card-top">
        <div className="seller-avatar-wrap">
          <img
            src={avatarImage}
            alt={name}
            className="seller-avatar"
            loading="lazy"
            decoding="async"
            onError={withImageFallback}
          />
        </div>
        <div className="seller-check"><CheckCircle2 size={17} /></div>
      </div>

      <div className="seller-content">
        <h3>{name}</h3>
        <div className="seller-stats">
          <span><Star size={15} className="fill-current" /> {rating.toFixed(1)}</span>
          <span><Store size={15} /> {sales.toLocaleString('tr-TR')} satış</span>
          <span><Clock3 size={15} /> {avgDeliveryTime}</span>
        </div>
      </div>

      <div className="seller-badges">
        {badges.slice(0, 3).map((badge) => (
          <span className={badgeClass(badge)} key={`${id}-${badge}`}>{badge}</span>
        ))}
      </div>
    </>
  );

  if (!href) {
    return <article className="seller-card group">{inner}</article>;
  }

  return (
    <Link href={href} className="seller-card group" aria-label={`${name} mağazasını görüntüle`}>
      {inner}
    </Link>
  );
}
