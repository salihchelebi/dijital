import { Search, Sparkles, Zap } from 'lucide-react';
import { Link } from 'wouter';
import CategoryCard from '@/components/CategoryCard';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import ProductCard, { type ProductCardProps } from '@/components/ProductCard';
import SectionHeader from '@/components/SectionHeader';
import SellerCard, { type SellerCardProps } from '@/components/SellerCard';
import TrustCard from '@/components/TrustCard';
import { assets, withImageFallback } from '@/lib/assets';
import { trpc } from '@/lib/trpc';

type CategoryItem = {
  id: string;
  name: string;
  description: string;
  productCount: number;
  href: string;
  assetImage: string;
};

// Static enrichment by slug (description, image, productCount)
const CATEGORY_ENRICHMENT: Record<string, { description: string; assetImage: string; productCount: number }> = {
  'oyun-para': { description: 'PUBG UC, Valorant VP, LoL RP ve daha fazlası.', assetImage: assets.products.gameCurrency, productCount: 1250 },
  'hediye-kartlari': { description: 'Steam, PlayStation, Xbox ve Google Play kartları.', assetImage: assets.products.giftCard, productCount: 890 },
  'abonelikler': { description: 'Netflix, Spotify, YouTube Premium ve daha fazlası.', assetImage: assets.products.entertainment, productCount: 620 },
  'yazilim-lisanslari': { description: 'Windows, Office, antivirüs ve yazılım lisansları.', assetImage: assets.products.license, productCount: 450 },
  'oyun-itemleri': { description: 'Skin, kasa, kozmetik ürünler ve oyun içi itemler.', assetImage: assets.products.gameItem, productCount: 2100 },
  'dijital-hizmetler': { description: 'Sunucu kurulum, bot entegrasyon ve özel hizmetler.', assetImage: assets.products.serverService, productCount: 380 },
  'yazilim': { description: 'Geliştirici araçları, güvenlik yazılımları ve daha fazlası.', assetImage: assets.products.office, productCount: 310 },
  'hesap': { description: 'Oyun hesapları, premium üyelikler ve daha fazlası.', assetImage: assets.products.license, productCount: 190 },
};

const FALLBACK_HOME_CATEGORIES: CategoryItem[] = [
  { id: 'oyun-para', name: 'Oyun Para Birimleri', description: 'PUBG UC, Valorant VP, LoL RP ve daha fazlası.', productCount: 1250, href: '/categories', assetImage: assets.products.gameCurrency },
  { id: 'hediye-kartlari', name: 'Hediye Kartları', description: 'Steam, PlayStation, Xbox ve Google Play kartları.', productCount: 890, href: '/categories', assetImage: assets.products.giftCard },
  { id: 'abonelikler', name: 'Abonelikler', description: 'Netflix, Spotify, YouTube Premium ve daha fazlası.', productCount: 620, href: '/categories', assetImage: assets.products.entertainment },
  { id: 'yazilim-lisanslari', name: 'Yazılım Lisansları', description: 'Windows, Office, antivirüs ve yazılım lisansları.', productCount: 450, href: '/categories', assetImage: assets.products.license },
  { id: 'oyun-itemleri', name: 'Oyun İtemleri', description: 'Skin, kasa, kozmetik ürünler ve oyun içi itemler.', productCount: 2100, href: '/categories', assetImage: assets.products.gameItem },
  { id: 'dijital-hizmetler', name: 'Dijital Hizmetler', description: 'Sunucu kurulum, bot entegrasyon ve özel hizmetler.', productCount: 380, href: '/categories', assetImage: assets.products.serverService },
];

const products: ProductCardProps[] = [
  {
    id: 'pubg-uc-100',
    name: 'PUBG UC 100',
    price: 49.99,
    oldPrice: 58.99,
    image: assets.products.gameCurrency,
    stock: 150,
    deliveryType: 'auto',
    sellerName: 'RoyaleStore',
    sellerRating: 4.8,
    salesCount: 1250,
    avgDeliveryTime: '1 dk.',
    isAutoDelivery: true,
  },
  {
    id: 'steam-code-50',
    name: 'Steam Cüzdan Kodu 50 TL',
    price: 41.99,
    oldPrice: 50,
    image: assets.products.steam,
    stock: 200,
    deliveryType: 'auto',
    sellerName: 'GameMarket',
    sellerRating: 4.9,
    salesCount: 2100,
    avgDeliveryTime: '1 dk.',
    isAutoDelivery: true,
  },
  {
    id: 'valorant-vp-1000',
    name: 'Valorant VP 1000',
    price: 149.99,
    oldPrice: 169.99,
    image: assets.products.valorant,
    stock: 180,
    deliveryType: 'auto',
    sellerName: 'VProStore',
    sellerRating: 4.7,
    salesCount: 3400,
    avgDeliveryTime: '2 dk.',
    isAutoDelivery: true,
  },
  {
    id: 'xbox-game-pass-1',
    name: 'Xbox Game Pass Ultimate 1 Ay',
    price: 84.99,
    oldPrice: 99.99,
    image: assets.products.xbox,
    stock: 120,
    deliveryType: 'auto',
    sellerName: 'XboxMarket',
    sellerRating: 4.6,
    salesCount: 2100,
    avgDeliveryTime: '3 dk.',
    isAutoDelivery: true,
  },
];

const instantProducts: ProductCardProps[] = [
  {
    id: 'google-play-50',
    name: 'Google Play Hediye Kartı 50 TL',
    price: 49.99,
    oldPrice: 54.99,
    image: assets.products.appGiftCard,
    stock: 220,
    deliveryType: 'auto',
    sellerName: 'GiftMarket',
    sellerRating: 4.9,
    salesCount: 1860,
    avgDeliveryTime: '1 dk.',
    isAutoDelivery: true,
    compact: true,
    highlighted: true,
  },
  {
    id: 'steam-25',
    name: 'Steam Cüzdan Kodu 25 TL',
    price: 20.99,
    oldPrice: 25,
    image: assets.products.steamWallet,
    stock: 175,
    deliveryType: 'auto',
    sellerName: 'Steam Uzmanı',
    sellerRating: 4.9,
    salesCount: 2500,
    avgDeliveryTime: '1 dk.',
    isAutoDelivery: true,
    compact: true,
    highlighted: true,
  },
  {
    id: 'discord-nitro-1',
    name: 'Discord Nitro 1 Ay',
    price: 49.99,
    oldPrice: 59.99,
    image: assets.products.creatorPackage,
    stock: 95,
    deliveryType: 'auto',
    sellerName: 'Dijital Hizmetler',
    sellerRating: 4.8,
    salesCount: 980,
    avgDeliveryTime: '2 dk.',
    isAutoDelivery: true,
    compact: true,
    highlighted: true,
  },
  {
    id: 'spotify-premium-1',
    name: 'Spotify Premium 1 Ay',
    price: 34.99,
    oldPrice: 44.99,
    image: assets.products.music,
    stock: 140,
    deliveryType: 'auto',
    sellerName: 'Abonelik Merkezi',
    sellerRating: 4.8,
    salesCount: 1120,
    avgDeliveryTime: '2 dk.',
    isAutoDelivery: true,
    compact: true,
    highlighted: true,
  },
];

const sellers: SellerCardProps[] = [
  {
    id: 'seller-gamemarket',
    name: 'GameMarket',
    rating: 4.9,
    sales: 32540,
    avgDeliveryTime: '1 dk.',
    badges: ['Doğrulanmış', 'Hızlı Teslimat', 'Güvenilir'],
    avatarImage: assets.sellers.fastSeller,
    href: '/seller/gamemarket',
  },
  {
    id: 'seller-vpro',
    name: 'VProStore',
    rating: 4.8,
    sales: 28410,
    avgDeliveryTime: '2 dk.',
    badges: ['Doğrulanmış', 'Hızlı Teslimat', 'Premium'],
    avatarImage: assets.sellers.valorantPro,
    href: '/seller/vprostore',
  },
  {
    id: 'seller-royale',
    name: 'RoyaleStore',
    rating: 4.8,
    sales: 25320,
    avgDeliveryTime: '1 dk.',
    badges: ['Doğrulanmış', 'Hızlı Teslimat', 'Otomatik'],
    avatarImage: assets.sellers.steamExpert,
    href: '/seller/royalestore',
  },
  {
    id: 'seller-xbox',
    name: 'XboxMarket',
    rating: 4.7,
    sales: 21890,
    avgDeliveryTime: '3 dk.',
    badges: ['Doğrulanmış', 'Güvenilir', 'Premium'],
    avatarImage: assets.sellers.xboxCenter,
    href: '/seller/xboxmarket',
  },
];

const aiFeatures = [
  { img: assets.ai.cheapest,  title: 'En Ucuz Ürün',       desc: 'Fiyatları otomatik karşılaştırır' },
  { img: assets.ai.trusted,   title: 'Güvenilir Satıcı',   desc: 'Puan ve satış geçmişini analiz eder' },
  { img: assets.ai.budget,    title: 'Bütçe Önerisi',      desc: 'Limitine göre en iyi seçeneği önerir' },
  { img: assets.ai.region,    title: 'Bölge Uyumluluğu',   desc: 'Türkiye uyumlu ürünleri filtreler' },
];

const howSteps = [
  { img: assets.trust.securePayment, step: '01', title: 'Ürünü Seç',          desc: 'Kategorileri ve filtreleri kullanarak aradığın dijital ürünü bul.' },
  { img: assets.trust.escrow,        step: '02', title: 'Güvenli Ödeme Yap',  desc: 'Ödemen korunarak havuzda bekler; satıcı parayı hemen almaz.' },
  { img: assets.trust.deliveredCode, step: '03', title: 'Kodu Anında Al',      desc: 'Onay sonrası kod otomatik olarak e-posta veya paneline teslim edilir.' },
  { img: assets.trust.buyerApproval, step: '04', title: 'Onayını Ver',         desc: 'Kodu kullandıktan sonra onayla; sorun olursa alıcı koruması devreye girer.' },
];

export default function Home() {
  const { data: dbCategories } = trpc.categories.list.useQuery();

  const categories: CategoryItem[] = (dbCategories && dbCategories.length > 0)
    ? dbCategories.slice(0, 6).map(cat => {
        const enrichment = CATEGORY_ENRICHMENT[cat.slug] ?? {
          description: 'Dijital ürünleri keşfet.',
          assetImage: assets.products.gameCurrency,
          productCount: 0,
        };
        return {
          id: String(cat.id),
          name: cat.name,
          description: enrichment.description,
          productCount: enrichment.productCount,
          href: '/categories',
          assetImage: enrichment.assetImage,
        };
      })
    : FALLBACK_HOME_CATEGORIES;

  return (
    <div className="site-shell">
      <Header />

      <main>
        {/* ── 1. HERO ─────────────────────────────────── */}
        <section className="hero-section">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="hero-kicker">
                <Sparkles size={17} /> AI uyumlu dijital ürün pazaryeri
              </div>
              <h1>Dijital ürünleri güvenle ve anında satın al</h1>
              <p>
                Oyun kodları, hediye kartları, lisanslar ve dijital hizmetleri güvenilir
                satıcılardan karşılaştır, satın al ve anında teslim al.
              </p>

              <div className="hero-search" role="search">
                <Search size={21} />
                <input
                  type="search"
                  placeholder="Örn: PUBG UC, Steam Cüzdan Kodu, Valorant VP..."
                  aria-label="Ürün ara"
                />
                <button type="button">Ara</button>
              </div>

              <div className="hero-actions">
                <Link href="/categories" className="primary-cta">
                  Ürünleri Keşfet
                </Link>
                <Link href="/deals" className="secondary-cta">
                  <Zap size={18} /> Günün Fırsatlarını Gör
                </Link>
              </div>
            </div>

            {/* Hero visual */}
            <div className="hero-visual-card" aria-label="Dijital ürün pazaryeri">
              <div className="hero-visual-glow" />
              <img
                src={assets.hero.primary}
                alt="Dijital ürünler, güvenli ödeme ve anında teslimat"
                className="hero-image"
                loading="eager"
                decoding="async"
                width={560}
                height={420}
                onError={withImageFallback}
              />
              {/* Mikro dekoratif objeler */}
              <img src={assets.micro.coin}      alt="" aria-hidden="true" className="micro-obj micro-coin"      loading="eager" width={48} height={48} />
              <img src={assets.micro.lightning} alt="" aria-hidden="true" className="micro-obj micro-lightning" loading="eager" width={40} height={40} />
              <img src={assets.micro.lock}      alt="" aria-hidden="true" className="micro-obj micro-lock hide-mobile-obj" loading="eager" width={36} height={36} />
              <img src={assets.micro.check}     alt="" aria-hidden="true" className="micro-obj micro-check hide-mobile-obj" loading="eager" width={36} height={36} />

              <div className="hero-stat-card hero-stat-top">
                <strong>7/24</strong>
                <span>Destek</span>
              </div>
              <div className="hero-stat-card hero-stat-bottom">
                <strong>1 dk.</strong>
                <span>Teslimat</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── 2. GÜVEN MİNİ BAR ───────────────────────── */}
        <section className="trust-section">
          <div className="container trust-grid">
            <TrustCard
              title="Güvenli Ödeme"
              description="Ödemeler korumalıdır ve teslimat onayına kadar güvence altında tutulur."
              image={assets.trust.securePayment}
              tone="green"
            />
            <TrustCard
              title="Anında Teslimat"
              description="Otomatik teslimat ürünlerinde kodlar saniyeler içinde hesabına ulaşır."
              image={assets.trust.deliveredCode}
              tone="blue"
            />
            <TrustCard
              title="Doğrulanmış Satıcılar"
              description="Satıcılar puan, satış geçmişi ve güven rozetleriyle şeffaf şekilde listelenir."
              image={assets.badges.verifiedSeller}
              tone="purple"
            />
          </div>
        </section>

        {/* ── 3. KATEGORİLER ──────────────────────────── */}
        <section className="page-section">
          <div className="container">
            <SectionHeader
              title="Popüler Kategoriler"
              description="En çok aranan dijital ürün kategorilerini sade kartlarla keşfet."
              actionLabel="Tüm Kategorileri Gör"
              actionHref="/categories"
            />
            <div className="category-grid">
              {categories.map((category) => (
                <CategoryCard key={category.id} {...category} />
              ))}
            </div>
          </div>
        </section>

        {/* ── 4. AI ALIŞVERİŞ ASİSTANI ───────────────── */}
        <section className="page-section ai-section">
          <div className="container">
            <div className="ai-layout">
              {/* Sol: metin + özellikler */}
              <div className="ai-copy">
                <div className="hero-kicker" style={{ justifyContent: 'flex-start' }}>
                  <Sparkles size={16} /> Akıllı Alışveriş
                </div>
                <h2>AI Alışveriş<br />Asistanın</h2>
                <p>
                  Yapay zeka destekli asistan, bütçene ve ihtiyacına göre en iyi
                  dijital ürünü bulmana yardım eder. Fiyat, bölge uyumluluğu ve
                  satıcı güvenilirliğini otomatik analiz eder.
                </p>
                <Link href="/ai-assistant" className="primary-cta" style={{ display: 'inline-flex', marginTop: 8 }}>
                  Asistanı Dene
                </Link>

                <div className="ai-features">
                  {aiFeatures.map((f) => (
                    <div key={f.title} className="ai-feature-card">
                      <img src={f.img} alt={f.title} loading="lazy" decoding="async" width={56} height={56} onError={withImageFallback} />
                      <div>
                        <strong>{f.title}</strong>
                        <span>{f.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sağ: robot maskot */}
              <div className="ai-mascot-wrap">
                <img
                  src={assets.ai.robot}
                  alt="AI alışveriş asistanı"
                  className="ai-mascot"
                  loading="lazy"
                  decoding="async"
                  width={320}
                  height={320}
                  onError={withImageFallback}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── 5. GÜNÜN FIRSATLARI ─────────────────────── */}
        <section className="page-section soft-section">
          <div className="container">
            <SectionHeader
              eyebrow="Bugünün seçkisi"
              title="Günün Fırsatları"
              description="Fiyat, satıcı puanı, stok ve teslimat süresi net görünen fırsatlar."
              actionLabel="Tüm Fırsatları Gör"
              actionHref="/deals"
            />
            <div className="product-grid">
              {products.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          </div>
        </section>

        {/* ── 6. NASIL ÇALIŞIR ────────────────────────── */}
        <section className="page-section how-section">
          <div className="container">
            <SectionHeader
              title="Nasıl Çalışır?"
              description="Dört adımda güvenli dijital alışveriş — hızlı, şeffaf ve korumalı."
            />
            <div className="how-grid">
              {howSteps.map((s) => (
                <div key={s.step} className="how-card">
                  <div className="how-icon-wrap">
                    <img src={s.img} alt={s.title} loading="lazy" decoding="async" width={72} height={72} onError={withImageFallback} />
                    <span className="how-step-num">{s.step}</span>
                  </div>
                  <strong>{s.title}</strong>
                  <p>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 7. EN İYİ SATICILАР ─────────────────────── */}
        <section className="page-section">
          <div className="container">
            <SectionHeader
              title="En Güvenilir Satıcılar"
              description="Satış geçmişi, puan ve teslimat hızına göre öne çıkan mağazalar."
              actionLabel="Tüm Satıcıları Gör"
              actionHref="/sellers"
            />
            <div className="seller-grid">
              {sellers.map((seller) => (
                <SellerCard key={seller.id} {...seller} />
              ))}
            </div>
          </div>
        </section>

        {/* ── 8. ANINDA TESLİMAT ──────────────────────── */}
        <section className="page-section instant-section">
          <div className="container">
            <SectionHeader
              eyebrow="Hızlı teslimat"
              title="Anında Teslimat Ürünleri"
              description="Ödeme onayından sonra otomatik olarak teslim edilen ürünler."
              actionLabel="Tümünü Gör"
              actionHref="/instant-delivery"
            />
            <div className="product-grid compact-product-grid">
              {instantProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
