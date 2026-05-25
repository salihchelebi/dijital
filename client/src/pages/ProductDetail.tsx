import { useMemo, useState } from 'react';
import { Star, Heart, Share2, Shield, CheckCircle, AlertCircle } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { TR } from '@/constants/tr';
import { trpc } from '@/lib/trpc';
import { useCart } from '@/contexts/CartContext';
import { useRoute } from 'wouter';
import { toast } from 'sonner';

export default function ProductDetail() {
  const [, params] = useRoute('/product/:id');
  const numericProductId = Number(params?.id);
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedRegion, setSelectedRegion] = useState('tr');
  const [playerId, setPlayerId] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [reviewFilter, setReviewFilter] = useState('all');

  const { data: apiProduct } = trpc.products.getById.useQuery(
    { productId: numericProductId },
    { enabled: Number.isFinite(numericProductId) && numericProductId > 0, retry: false } as any,
  );

  const fallbackProduct = {
    id: 'product-1',
    name: 'PUBG UC 100',
    price: 89.99,
    oldPrice: 119.99,
    image: 'https://via.placeholder.com/400x400?text=PUBG+UC',
    stock: 150,
    deliveryType: 'auto',
    sellerName: 'Hızlı Satıcı',
    sellerRating: 4.8,
    salesCount: 1250,
    avgDeliveryTime: '< 1 dakika',
    isAutoDelivery: true,
    description: `PUBG UC 100 - Resmi Battlegrounds Kripto Para Birimi

Bu ürün, PlayerUnknown's Battlegrounds (PUBG) oyununda kullanabileceğiniz 100 UC (Battlegrounds Kripto Para Birimi) içerir.

Özellikler:
- Hızlı ve güvenli teslimat
- Resmi PUBG hesabınıza doğrudan yükleme
- 24/7 müşteri desteği
- Tüm bölgelerde geçerli

Nasıl kullanılır:
1. Ürünü satın alın
2. Teslimat kodunu alın
3. PUBG hesabınıza giriş yapın
4. Kodu kullanın ve UC'nizi alın`,
    regions: ['TR', 'Global', 'EU', 'NA'],
  };

  const product = useMemo(() => {
    if (!apiProduct) return fallbackProduct;
    return {
      id: String(apiProduct.id),
      name: apiProduct.name,
      price: Number(apiProduct.price),
      oldPrice: apiProduct.oldPrice ? Number(apiProduct.oldPrice) : undefined,
      image: 'https://via.placeholder.com/400x400?text=' + encodeURIComponent(apiProduct.name),
      stock: apiProduct.stock ?? 0,
      deliveryType: apiProduct.deliveryType,
      sellerName: `Satıcı #${apiProduct.sellerId}`,
      sellerRating: Number(apiProduct.avgRating ?? 0) || 4.8,
      salesCount: apiProduct.salesCount ?? 0,
      avgDeliveryTime: apiProduct.deliveryType === 'auto' ? '< 1 dakika' : '24 saat içinde',
      isAutoDelivery: apiProduct.deliveryType === 'auto',
      description: apiProduct.description || 'Bu ürün için detaylı açıklama yakında eklenecek.',
      regions: apiProduct.region ? [apiProduct.region, 'Global'] : ['TR', 'Global', 'EU', 'NA'],
    };
  }, [apiProduct]);

  const faqs = [
    {
      question: 'Kod nasıl kullanılır?',
      answer:
        'Teslimat sonrası aldığınız kodu PUBG hesabınıza giriş yaparak Redemption Code bölümüne yapıştırmanız yeterlidir.',
    },
    {
      question: 'Yanlış ID girersem ne olur?',
      answer:
        'Yanlış ID girilmesi durumunda destek ekibimiz sizinle iletişime geçerek sorunu çözecektir.',
    },
    {
      question: 'Teslimat gecikirse ne olur?',
      answer:
        'Otomatik teslimat sistemimiz 99.9% başarı oranına sahiptir. Gecikme durumunda destek ekibi hemen devreye girer.',
    },
    {
      question: 'Ürün çalışmazsa ne olur?',
      answer:
        'Ürün çalışmazsa 7 gün içinde tam iade yapılır. Destek ekibimize bildirmeniz yeterlidir.',
    },
    {
      question: 'Bölge hatası olursa ne olur?',
      answer:
        'Bölge uyumsuzluğu durumunda ürün değiştirilir veya tam iade yapılır.',
    },
  ];

  const reviews = [
    {
      id: 'review-1',
      author: 'Kullanıcı123',
      rating: 5,
      deliverySpeed: 5,
      productAccuracy: 5,
      supportQuality: 5,
      comment: 'Çok hızlı ve güvenilir. Tavsiye ederim.',
      date: '2 gün önce',
      helpful: 24,
    },
    {
      id: 'review-2',
      author: 'Oyuncu456',
      rating: 4,
      deliverySpeed: 5,
      productAccuracy: 4,
      supportQuality: 4,
      comment: 'Teslimat çok hızlı oldu. Ürün mükemmel.',
      date: '1 hafta önce',
      helpful: 18,
    },
    {
      id: 'review-3',
      author: 'GamerPro',
      rating: 5,
      deliverySpeed: 5,
      productAccuracy: 5,
      supportQuality: 5,
      comment: 'En iyi satıcı. Çok memnunum.',
      date: '2 hafta önce',
      helpful: 42,
    },
  ];

  const discount = product.oldPrice ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) : 0;

  const handleCheckout = () => {
    addToCart({
      productKey: product.id,
      productName: product.name,
      productImage: product.image,
      productPrice: product.price,
    });
    toast.success('Ürün sepete eklendi. Sepet sayfasından ödemeye geçebilirsiniz.');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1">
        <div className="container py-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
            <a href="/" className="hover:text-accent transition-colors">
              {TR.nav.home}
            </a>
            <span>/</span>
            <a href="/categories" className="hover:text-accent transition-colors">
              {TR.nav.categories}
            </a>
            <span>/</span>
            <span className="text-foreground">{product.name}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left: Product Image */}
            <div className="lg:col-span-1">
              <div className="bg-card rounded-lg border border-border overflow-hidden sticky top-20">
                <div className="relative bg-muted aspect-square flex items-center justify-center">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  {discount > 0 && (
                    <div className="absolute top-4 right-4 bg-destructive text-destructive-foreground px-3 py-1 rounded-lg font-bold">
                      -{discount}%
                    </div>
                  )}
                </div>

                {/* Share & Favorite */}
                <div className="p-4 flex gap-2">
                  <Button variant="outline" className="flex-1" size="sm">
                    <Heart size={18} />
                    {TR.products.addToFavorites}
                  </Button>
                  <Button variant="outline" size="sm">
                    <Share2 size={18} />
                  </Button>
                </div>
              </div>
            </div>

            {/* Middle: Product Info & Purchase Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Product Header */}
              <div>
                <h1 className="text-3xl font-poppins font-bold text-foreground mb-2">
                  {product.name}
                </h1>
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-1">
                    <Star size={18} className="text-yellow-500 fill-yellow-500" />
                    <span className="font-bold text-foreground">{product.sellerRating}</span>
                    <span className="text-muted-foreground">({product.salesCount} satış)</span>
                  </div>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-3 mb-4">
                  <span className="text-4xl font-bold text-accent">
                    {product.price.toLocaleString('tr-TR')} ₺
                  </span>
                  {product.oldPrice && (
                    <span className="text-lg text-muted-foreground line-through">
                      {product.oldPrice.toLocaleString('tr-TR')} ₺
                    </span>
                  )}
                </div>

                {/* Seller Info */}
                <div className="bg-card border border-border rounded-lg p-4">
                  <p className="text-sm text-muted-foreground mb-2">Satıcı:</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-bold text-foreground">{product.sellerName}</p>
                      <p className="text-sm text-muted-foreground">
                        ⚡ {product.avgDeliveryTime}
                      </p>
                    </div>
                    <Button variant="outline" size="sm">
                      Mağazayı Ziyaret Et
                    </Button>
                  </div>
                </div>
              </div>

              {/* Trust Box */}
              <div className="bg-accent/10 border border-accent/30 rounded-lg p-4 space-y-3">
                <h3 className="font-bold text-foreground flex items-center gap-2">
                  <Shield size={20} className="text-accent" />
                  {TR.productDetail.trustBox}
                </h3>
                <div className="space-y-2 text-sm text-foreground">
                  <div className="flex items-start gap-2">
                    <CheckCircle size={16} className="text-green-500 flex-shrink-0 mt-0.5" />
                    <span>{TR.productDetail.securePayment}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle size={16} className="text-green-500 flex-shrink-0 mt-0.5" />
                    <span>{TR.productDetail.verifiedVendor}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle size={16} className="text-green-500 flex-shrink-0 mt-0.5" />
                    <span>{TR.productDetail.supportTeam}</span>
                  </div>
                  {product.isAutoDelivery && (
                    <div className="flex items-start gap-2">
                      <CheckCircle size={16} className="text-green-500 flex-shrink-0 mt-0.5" />
                      <span>{TR.productDetail.autoDelivery}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Purchase Form */}
              <div className="bg-card border border-border rounded-lg p-6 space-y-4">
                <h3 className="font-bold text-foreground">{TR.purchase.playerID}</h3>

                {/* Player ID Input */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    {TR.purchase.playerID}
                  </label>
                  <input
                    type="text"
                    value={playerId}
                    onChange={(e) => setPlayerId(e.target.value)}
                    placeholder="Oyuncu ID'nizi girin"
                    className="w-full bg-input border border-border rounded-lg px-4 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                {/* Region Select */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    {TR.purchase.serverRegion}
                  </label>
                  <select
                    value={selectedRegion}
                    onChange={(e) => setSelectedRegion(e.target.value)}
                    className="w-full bg-input border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    {product.regions.map((region) => (
                      <option key={region} value={region.toLowerCase()}>
                        {region}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Quantity */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    {TR.purchase.quantity}
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3 py-2 bg-muted hover:bg-accent/20 rounded-lg transition-colors"
                    >
                      −
                    </button>
                    <input
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                      className="flex-1 bg-input border border-border rounded-lg px-4 py-2 text-center text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3 py-2 bg-muted hover:bg-accent/20 rounded-lg transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Coupon Code */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    {TR.purchase.couponCode}
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder="Kupon kodunu girin"
                      className="flex-1 bg-input border border-border rounded-lg px-4 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                    <Button variant="outline">{TR.purchase.applyCode}</Button>
                  </div>
                </div>

                {/* Total Price */}
                <div className="border-t border-border pt-4">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-foreground">Toplam:</span>
                    <span className="text-2xl font-bold text-accent">
                      {(product.price * quantity).toLocaleString('tr-TR')} ₺
                    </span>
                  </div>

                  {/* Stock Status */}
                  <div className="mb-4 flex items-center gap-2 text-sm">
                    {product.stock > 0 ? (
                      <>
                        <CheckCircle size={16} className="text-green-500" />
                        <span className="text-green-500">
                          {product.stock} stokta var
                        </span>
                      </>
                    ) : (
                      <>
                        <AlertCircle size={16} className="text-destructive" />
                        <span className="text-destructive">Stok yok</span>
                      </>
                    )}
                  </div>

                  {/* Checkout Button */}
                  <Button className="w-full" size="lg" disabled={product.stock === 0} onClick={handleCheckout}>
                    {TR.purchase.checkout}
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Product Description & FAQ */}
          <div className="mt-16 space-y-8">
            {/* Description */}
            <div>
              <h2 className="text-2xl font-poppins font-bold text-foreground mb-4">
                {TR.productDetail.description}
              </h2>
              <div className="bg-card border border-border rounded-lg p-6 text-foreground whitespace-pre-wrap">
                {product.description}
              </div>
            </div>

            {/* FAQ */}
            <div>
              <h2 className="text-2xl font-poppins font-bold text-foreground mb-4">
                {TR.productDetail.faq}
              </h2>
              <Accordion type="single" collapsible className="bg-card border border-border rounded-lg">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`faq-${index}`}>
                    <AccordionTrigger className="px-6 py-4 hover:bg-muted/50 transition-colors">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="px-6 py-4 text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            {/* Reviews */}
            <div>
              <h2 className="text-2xl font-poppins font-bold text-foreground mb-4">
                {TR.productDetail.reviews}
              </h2>

              {/* Review Filter */}
              <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
                {['all', 'newest', 'helpful', 'lowest', 'photos'].map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setReviewFilter(filter)}
                    className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                      reviewFilter === filter
                        ? 'bg-accent text-accent-foreground'
                        : 'bg-card border border-border text-foreground hover:border-accent'
                    }`}
                  >
                    {filter === 'all' && 'Tümü'}
                    {filter === 'newest' && 'En Yeni'}
                    {filter === 'helpful' && 'En Yararlı'}
                    {filter === 'lowest' && 'Düşük Puanlı'}
                    {filter === 'photos' && 'Fotoğraflı'}
                  </button>
                ))}
              </div>

              {/* Reviews List */}
              <div className="space-y-4">
                {reviews.map((review) => (
                  <div key={review.id} className="bg-card border border-border rounded-lg p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="font-bold text-foreground">{review.author}</p>
                        <p className="text-sm text-muted-foreground">{review.date}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={16}
                            className={
                              i < review.rating
                                ? 'text-yellow-500 fill-yellow-500'
                                : 'text-muted-foreground'
                            }
                          />
                        ))}
                      </div>
                    </div>

                    <p className="text-foreground mb-4">{review.comment}</p>

                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span>👍 {review.helpful} kişi bunu yararlı buldu</span>
                      <button className="text-accent hover:underline">Yararlı Bul</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
