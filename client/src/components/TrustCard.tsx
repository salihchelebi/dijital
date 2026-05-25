import { withImageFallback } from '@/lib/assets';

type TrustCardProps = {
  title: string;
  description: string;
  image: string;
  tone?: 'green' | 'blue' | 'purple';
};

const toneClass = {
  green: 'trust-card-green',
  blue: 'trust-card-blue',
  purple: 'trust-card-purple',
};

export default function TrustCard({ title, description, image, tone = 'blue' }: TrustCardProps) {
  return (
    <article className={`trust-card ${toneClass[tone]}`}>
      <div className="trust-icon-wrap">
        <img
          src={image}
          alt={title}
          className="trust-icon"
          loading="lazy"
          decoding="async"
          onError={withImageFallback}
        />
      </div>
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </article>
  );
}
