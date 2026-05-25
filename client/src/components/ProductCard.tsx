import { Bell, CheckCircle2, Clock3, Heart, ShoppingCart, Star } from 'lucide-react';
import { Link } from 'wouter';
import { assets, withImageFallback } from '@/lib/assets';

export interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  image: string;
  stock: number;
  deliveryType: 'auto' | 'manual' | 'player-id' | 'vendor-approved';
  sellerName: string;
  sellerRating: number;
  salesCount: number;
  avgDeliveryTime: string;
  isAutoDelivery?: boolean;
  compact?: boolean;
  highlighted?: boolean;
  onAddToCart?: () => void;
  onAddToFavorites?: () => void;
  onSetPriceAlert?: () => void;
}

function formatPrice(price: number) {
  return price.toLocaleString('tr-TR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export default function ProductCard({
  id,
  name,
  price,
  oldPrice,
  image,
  stock,
  sellerName,
  sellerRating,
  salesCount,
  avgDeliveryTime,
  isAutoDelivery,
  compact = false,
  highlighted = false,
  onAddToCart,
  onAddToFavorites,
  onSetPriceAlert,
}: ProductCardProps) {
  const discount = oldPrice ? Math.max(1, Math.round(((oldPrice - price) / oldPrice) * 100)) : 0;
  const rootClass = `product-card group ${compact ? 'product-card-compact' : ''} ${highlighted ? 'product-card-highlighted' : ''}`;

  return (
    <article className={rootClass}>
      <Link href={`/product/${id}`} className="product-link" aria-label={`${name} ürün detayına git`}>
        <div className="product-image-panel">
          {discount > 0 && <span className="discount-chip">-%{discount}</span>}
          {isAutoDelivery && <span className="delivery-chip">Otomatik Teslimat</span>}
          <img
            src={image}
            alt={name}
            className="product-image"
            loading={compact ? 'lazy' : 'eager'}
            decoding="async"
            onError={withImageFallback}
          />
          <img
            src={assets.badges.autoDelivery}
            alt=""
            className="product-float-badge"
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            onError={withImageFallback}
          />
        </div>

        <div className="product-content">
          <div className="product-title-row">
            <h3>{name}</h3>
            <button
              type="button"
              className="icon-action"
              aria-label="Favorilere ekle"
              onClick={(event) => {
                event.preventDefault();
                onAddToFavorites?.();
              }}
            >
              <Heart size={17} />
            </button>
          </div>

          <div className="product-price-row">
            <span className="product-price">{formatPrice(price)} TL</span>
            {oldPrice && <span className="product-old-price">{formatPrice(oldPrice)} TL</span>}
          </div>

          <div className="product-seller-row">
            <CheckCircle2 size={15} />
            <span>{sellerName}</span>
          </div>

          <div className="product-meta-grid">
            <span><Star size={14} className="fill-current" /> {sellerRating.toFixed(1)} ({salesCount.toLocaleString('tr-TR')})</span>
            <span><Clock3 size={14} /> {avgDeliveryTime}</span>
            <span className={stock > 20 ? 'stock-ok' : 'stock-low'}>{stock > 0 ? `${stock} stokta` : 'Stok yok'}</span>
          </div>
        </div>
      </Link>

      <div className="product-actions">
        <button
          type="button"
          className="buy-button"
          onClick={onAddToCart}
        >
          <ShoppingCart size={17} />
          Hemen Al
        </button>
        <button
          type="button"
          className="alarm-button"
          aria-label="Fiyat alarmı kur"
          onClick={onSetPriceAlert}
        >
          <Bell size={17} />
        </button>
      </div>
    </article>
  );
}
