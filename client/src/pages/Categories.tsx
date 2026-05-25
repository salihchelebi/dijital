import { useEffect, useMemo, useState } from 'react';
import { ShoppingCart, Zap, Star, Clock } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { assets, withImageFallback } from '@/lib/assets';
import { useCart } from '@/contexts/CartContext';
import { toast } from 'sonner';
import { trpc } from '@/lib/trpc';

// ─── Mock Product Data (by category slug) ───────────────────────────────────

type MockProduct = {
  id: string;
  name: string;
  description: string;
  image: string;
  price: number;
  oldPrice?: number;
  badge?: string;
  rating: number;
  sold: number;
};

const MOCK_PRODUCTS_BY_SLUG: Record<string, MockProduct[]> = {
  'oyun-para': [
    { id: 'gc-1', name: 'Valorant VP 1000', description: 'Riot Points ile yeni silah kaplaması ve ajan al. Türkiye sunucusu.', image: assets.products.valorant, price: 89, oldPrice: 110, badge: 'Çok Satan', rating: 4.9, sold: 12400 },
    { id: 'gc-2', name: 'Valorant VP 2100', description: 'İkili paket VP ile sezon savaş pasını da satın alabilirsiniz.', image: assets.products.valorantAlt, price: 175, oldPrice: 210, badge: 'İndirim', rating: 4.8, sold: 8700 },
    { id: 'gc-3', name: 'Steam Cüzdan 50₺', description: 'Türkiye bölgesi Steam cüzdanınıza anında 50₺ yükleyin.', image: assets.products.steam, price: 55, rating: 4.7, sold: 5600 },
    { id: 'gc-4', name: 'Steam Cüzdan 100₺', description: 'Yeni çıkan oyunları hemen indirimli alın, fırsatları kaçırmayın.', image: assets.products.steamWallet, price: 108, oldPrice: 115, badge: 'Hızlı Teslimat', rating: 4.9, sold: 9300 },
    { id: 'gc-5', name: 'PUBG UC 600', description: 'PUBG Mobile için 600 UC. Anında hesabınıza yüklenir.', image: assets.products.gameCurrency, price: 45, rating: 4.6, sold: 3200 },
    { id: 'gc-6', name: 'PUBG UC 1800', description: 'Büyük paket UC ile daha fazla tasarruf edin, stok sınırlı!', image: assets.products.gameCurrencyAlt, price: 99, oldPrice: 130, badge: 'Son Stok', rating: 4.7, sold: 2100 },
    { id: 'gc-7', name: 'League of Legends RP 1380', description: 'LoL için Riot Points, Türkiye sunucusu.', image: assets.products.gameCurrency, price: 65, rating: 4.8, sold: 7200 },
    { id: 'gc-8', name: 'Free Fire Elmas 1080', description: 'Free Fire hesabınıza anında 1080 elmas yüklenir.', image: assets.products.gameCurrencyAlt, price: 55, oldPrice: 70, badge: 'Popüler', rating: 4.7, sold: 5100 },
    { id: 'gc-9', name: 'Mobile Legends Diamond 565', description: '565 Elmas + 28 Elmas bonus. Hızlı teslimat.', image: assets.products.gameCurrency, price: 75, rating: 4.6, sold: 4300 },
    { id: 'gc-10', name: 'Brawl Stars Elmas 80', description: 'Supercell oyunu Brawl Stars için 80 elmas.', image: assets.products.gameCurrencyAlt, price: 40, badge: 'Anında', rating: 4.5, sold: 3800 },
    { id: 'gc-11', name: 'Clash of Clans Değerli Taş', description: 'COC için değerli taş paketi, tüm boyutlar mevcut.', image: assets.products.gameCurrency, price: 60, rating: 4.7, sold: 4100 },
    { id: 'gc-12', name: 'Genshin Impact Kristal', description: 'Genshin Impact için kristal yükleme paketi.', image: assets.products.gameCurrencyAlt, price: 85, oldPrice: 100, badge: 'İndirim', rating: 4.8, sold: 2900 },
    { id: 'gc-13', name: 'Fortnite V-Bucks 1000', description: '1000 V-Bucks, tüm platformlarda geçerli.', image: assets.products.gameCurrency, price: 79, rating: 4.6, sold: 3500 },
    { id: 'gc-14', name: 'Apex Legends Coin 1000', description: 'Apex Legends için 1000 Apex Coin.', image: assets.products.gameCurrencyAlt, price: 69, rating: 4.5, sold: 2700 },
    { id: 'gc-15', name: 'FIFA Ultimate Team Coin', description: 'FUT için güvenli coin transferi. 48 saat garanti.', image: assets.products.gameCurrency, price: 120, oldPrice: 150, badge: 'Garantili', rating: 4.8, sold: 1900 },
  ],
  'hediye-kartlari': [
    { id: 'gk-1', name: 'Xbox Gift Card 50$', description: 'Xbox Game Pass, oyunlar ve içerikler için dijital hediye kartı.', image: assets.products.xbox, price: 1650, oldPrice: 1800, badge: 'Popüler', rating: 4.9, sold: 7800 },
    { id: 'gk-2', name: 'Steam Hediye Kartı 25$', description: 'Steam mağazasında geçerli evrensel hediye kartı kodu.', image: assets.products.giftCard, price: 850, rating: 4.7, sold: 4500 },
    { id: 'gk-3', name: 'iTunes / App Store 10$', description: 'Uygulama içi satın almalar ve premium üyelikler için.', image: assets.products.appGiftCard, price: 350, badge: 'Anında Teslimat', rating: 4.8, sold: 6200 },
    { id: 'gk-4', name: 'Google Play 15$', description: 'Android uygulamaları, oyunlar ve içerik satın alımları.', image: assets.products.entertainment, price: 520, oldPrice: 580, rating: 4.6, sold: 3100 },
    { id: 'gk-5', name: 'Steam Hediye Kartı 50$', description: 'Büyük satın almalar için ideal hediye kartı seçeneği.', image: assets.products.giftCard, price: 1680, oldPrice: 1750, badge: 'İndirim', rating: 4.7, sold: 2900 },
    { id: 'gk-6', name: 'PlayStation Store 20$', description: 'PS4/PS5 oyunları, DLC ve PS Plus için hediye kartı.', image: assets.products.appGiftCard, price: 680, rating: 4.8, sold: 5100 },
    { id: 'gk-7', name: 'Amazon Gift Card 25$', description: 'Amazon alışverişlerinizde kullanabileceğiniz hediye kartı.', image: assets.products.giftCard, price: 850, oldPrice: 920, badge: 'Tasarruf', rating: 4.7, sold: 2300 },
    { id: 'gk-8', name: 'Nintendo eShop 20$', description: 'Switch oyunları ve içerikleri için eShop hediye kartı.', image: assets.products.appGiftCard, price: 680, rating: 4.6, sold: 1800 },
    { id: 'gk-9', name: 'Razer Gold 10$', description: 'Razer destekli oyun ve platformlarda geçerli gold.', image: assets.products.giftCard, price: 350, badge: 'Hızlı', rating: 4.5, sold: 2100 },
    { id: 'gk-10', name: 'Battle.net Balance 20$', description: 'Blizzard oyunları için balance yüklemesi.', image: assets.products.entertainment, price: 680, rating: 4.7, sold: 1600 },
    { id: 'gk-11', name: 'Origin / EA 20$', description: 'EA oyunları ve içerikler için hediye kartı.', image: assets.products.giftCard, price: 680, oldPrice: 720, badge: 'İndirim', rating: 4.5, sold: 1400 },
    { id: 'gk-12', name: 'Roblox 10$ Robux', description: '800 Robux içeren hediye kartı kodu.', image: assets.products.appGiftCard, price: 350, badge: 'Popüler', rating: 4.8, sold: 4700 },
    { id: 'gk-13', name: 'Minecraft Hediye Kartı', description: 'Minecraft Java veya Bedrock için lisans kodu.', image: assets.products.giftCard, price: 450, rating: 4.7, sold: 2800 },
    { id: 'gk-14', name: 'Twitch Bit Card 10$', description: 'Favori yayıncınıza destek vermek için Twitch Bit.', image: assets.products.appGiftCard, price: 350, rating: 4.5, sold: 1200 },
    { id: 'gk-15', name: 'Uber Gift Card 25$', description: 'Uber ve Uber Eats için kullanılabilir hediye kartı.', image: assets.products.giftCard, price: 850, badge: 'Çok Yönlü', rating: 4.6, sold: 980 },
  ],
  'abonelikler': [
    { id: 'ab-1', name: 'Xbox Game Pass 1 Ay', description: 'Yüzlerce oyuna anında erişim. Konsol ve PC desteği.', image: assets.products.xbox, price: 199, badge: 'Çok Satan', rating: 4.9, sold: 18500 },
    { id: 'ab-2', name: 'Netflix 3 Aylık Premium', description: 'Dizi, film ve belgesellere 4K kalitesinde erişim.', image: assets.products.entertainment, price: 449, oldPrice: 540, badge: 'İndirim', rating: 4.8, sold: 9200 },
    { id: 'ab-3', name: 'Spotify Premium 1 Ay', description: 'Sınırsız müzik dinleme, offline mod ve yüksek ses kalitesi.', image: assets.products.music, price: 69, rating: 4.7, sold: 7600 },
    { id: 'ab-4', name: 'Spotify Premium 6 Ay', description: '6 aylık paket ile %20 tasarruf yapın.', image: assets.products.music, price: 369, oldPrice: 414, badge: 'Tasarruf', rating: 4.8, sold: 4300 },
    { id: 'ab-5', name: 'PlayStation Plus 1 Ay', description: 'PS4/PS5 çevrimiçi oyun ve ücretsiz oyunlara erişim.', image: assets.products.xbox, price: 299, rating: 4.6, sold: 5100 },
    { id: 'ab-6', name: 'YouTube Premium 1 Ay', description: 'Reklamsız YouTube ve YouTube Music erişimi.', image: assets.products.entertainment, price: 179, badge: 'Hızlı Teslimat', rating: 4.7, sold: 8800 },
    { id: 'ab-7', name: 'Disney+ 1 Aylık', description: 'Marvel, Star Wars ve Disney içeriklerine erişim.', image: assets.products.entertainment, price: 149, rating: 4.6, sold: 6700 },
    { id: 'ab-8', name: 'Amazon Prime 1 Ay', description: 'Prime Video, ücretsiz kargo ve Prime Reading dahil.', image: assets.products.entertainment, price: 89, badge: 'Avantajlı', rating: 4.7, sold: 5400 },
    { id: 'ab-9', name: 'EA Play Pro 1 Ay', description: 'Tüm EA oyunlarına tam erişim, PC için.', image: assets.products.xbox, price: 149, rating: 4.5, sold: 2900 },
    { id: 'ab-10', name: 'Crunchyroll Premium 1 Ay', description: 'Reklamsız anime izleme, tüm sezonlara erişim.', image: assets.products.entertainment, price: 99, badge: 'Anime', rating: 4.8, sold: 4200 },
    { id: 'ab-11', name: 'Apple TV+ 1 Ay', description: 'Apple orijinal dizileri ve filmlerine erişim.', image: assets.products.entertainment, price: 79, rating: 4.5, sold: 1800 },
    { id: 'ab-12', name: 'Deezer Premium 1 Ay', description: 'Yüksek kaliteli müzik streaming ve offline dinleme.', image: assets.products.music, price: 59, rating: 4.4, sold: 1300 },
    { id: 'ab-13', name: 'Xbox Game Pass 3 Ay', description: '3 aylık Game Pass Ultimate, Gold dahil.', image: assets.products.xbox, price: 549, oldPrice: 597, badge: 'İndirim', rating: 4.9, sold: 7800 },
    { id: 'ab-14', name: 'Twitch Turbo 1 Ay', description: 'Reklamsız Twitch izleme ve özel emote seti.', image: assets.products.entertainment, price: 89, rating: 4.4, sold: 950 },
    { id: 'ab-15', name: 'Hulu 1 Ay Premium', description: 'Hulu original diziler ve canlı TV seçeneği.', image: assets.products.entertainment, price: 179, badge: 'ABD', rating: 4.5, sold: 720 },
  ],
  'yazilim-lisanslari': [
    { id: 'sw-1', name: 'Windows 11 Pro', description: 'Orijinal lisans anahtarı, aktivasyon garantili. 1 PC için.', image: assets.products.license, price: 299, oldPrice: 450, badge: 'Popüler', rating: 4.9, sold: 14200 },
    { id: 'sw-2', name: 'Microsoft Office 2021', description: 'Kelime işlemci, hesap tablosu ve sunum aracı içeren lisans.', image: assets.products.office, price: 349, oldPrice: 499, badge: 'İndirim', rating: 4.8, sold: 11300 },
    { id: 'sw-3', name: 'Kaspersky Antivirüs 1 Yıl', description: 'Gerçek zamanlı koruma, VPN ve kimlik avı engelleme.', image: assets.products.antivirus, price: 129, rating: 4.7, sold: 8700 },
    { id: 'sw-4', name: 'Kaspersky Antivirüs 3 Yıl', description: '3 yıllık kapsamlı koruma, 3 cihaz için.', image: assets.products.antivirus, price: 299, oldPrice: 387, badge: 'Tasarruf', rating: 4.8, sold: 5600 },
    { id: 'sw-5', name: 'Microsoft 365 Personal', description: 'Yıllık abonelik, bulut depolama ve online uygulamalar.', image: assets.products.office, price: 499, badge: 'Anında', rating: 4.9, sold: 7200 },
    { id: 'sw-6', name: 'Windows 11 Home', description: 'Home sürüm lisans. Ev kullanıcıları için ideal.', image: assets.products.license, price: 199, oldPrice: 299, badge: 'Ekonomik', rating: 4.7, sold: 9100 },
    { id: 'sw-7', name: 'ESET NOD32 1 Yıl', description: 'Hafif ve etkili antivirüs koruması, 1 yıl.', image: assets.products.antivirus, price: 99, rating: 4.6, sold: 4800 },
    { id: 'sw-8', name: 'Adobe Acrobat Pro', description: 'PDF oluşturma, düzenleme ve dönüştürme yazılımı.', image: assets.products.office, price: 699, oldPrice: 899, badge: 'Pro', rating: 4.8, sold: 3200 },
    { id: 'sw-9', name: 'Malwarebytes Premium', description: 'Gelişmiş kötü amaçlı yazılım koruması, 1 yıl.', image: assets.products.antivirus, price: 149, rating: 4.7, sold: 3900 },
    { id: 'sw-10', name: 'Windows Server 2022', description: 'Sunucu lisansı, işletmeler için ideal.', image: assets.products.license, price: 1499, badge: 'Kurumsal', rating: 4.9, sold: 890 },
    { id: 'sw-11', name: 'AutoCAD LT 1 Yıl', description: 'Teknik çizim ve tasarım yazılımı lisansı.', image: assets.products.office, price: 2499, badge: 'Profesyonel', rating: 4.8, sold: 450 },
    { id: 'sw-12', name: 'Bitdefender Total Security', description: 'Tüm cihazlar için kapsamlı güvenlik paketi.', image: assets.products.antivirus, price: 199, oldPrice: 280, badge: 'İndirim', rating: 4.7, sold: 2700 },
    { id: 'sw-13', name: 'Microsoft Office 2019', description: 'Kalıcı lisans, bulut gerekmez.', image: assets.products.office, price: 249, rating: 4.6, sold: 6800 },
    { id: 'sw-14', name: 'WinRAR Lisans', description: 'Ömür boyu WinRAR lisansı, tüm versiyonlar.', image: assets.products.license, price: 79, badge: 'Ömür Boyu', rating: 4.5, sold: 5400 },
    { id: 'sw-15', name: 'CCleaner Professional', description: 'PC temizleme ve optimizasyon aracı, 1 yıl.', image: assets.products.license, price: 119, rating: 4.5, sold: 3100 },
  ],
  'oyun-itemleri': [
    { id: 'gi-1', name: 'Rare Skin Kasası', description: 'İçinde nadir silah kaplaması ve kostüm bulunabilir.', image: assets.products.gameItem, price: 55, badge: 'Çok Satan', rating: 4.6, sold: 22100 },
    { id: 'gi-2', name: 'Valorant Silah Kaplaması', description: 'Seçili oyun için özel karakter eşyası ve aksesuarları.', image: assets.products.gameItem, price: 89, oldPrice: 120, badge: 'İndirim', rating: 4.7, sold: 9800 },
    { id: 'gi-3', name: 'Yayıncı Overlay Paketi', description: 'Canlı yayın için profesyonel görünüm şablonları.', image: assets.products.creatorPackage, price: 149, badge: 'Özel', rating: 4.8, sold: 3400 },
    { id: 'gi-4', name: 'Rekabetçi Rank Boost', description: 'Rekabetçi oyunlarda elo/rank yükseltme hizmeti.', image: assets.products.valorant, price: 175, rating: 4.5, sold: 7200 },
    { id: 'gi-5', name: 'Efsane Kaplama Paketi', description: 'Oyundaki en nadide kaplama seçeneklerinden biri.', image: assets.products.gameItem, price: 199, oldPrice: 250, badge: 'Nadir', rating: 4.9, sold: 2800 },
    { id: 'gi-6', name: 'Streaming Pack Pro', description: 'Twitch ve YouTube yayıncıları için hazır grafik paketi.', image: assets.products.creatorPackage, price: 299, badge: 'Yeni', rating: 4.8, sold: 1900 },
    { id: 'gi-7', name: 'CS2 Knife Skin', description: 'Counter-Strike 2 için özel bıçak kaplaması.', image: assets.products.gameItem, price: 350, oldPrice: 450, badge: 'Nadir', rating: 4.9, sold: 1200 },
    { id: 'gi-8', name: 'Fortnite Skin Bundle', description: 'Fortnite için özel karakter ve aksesuar seti.', image: assets.products.gameItem, price: 120, rating: 4.6, sold: 4500 },
    { id: 'gi-9', name: 'PUBG M416 Kaplama', description: 'PUBG Mobile için özel M416 silah kaplaması.', image: assets.products.gameItem, price: 65, badge: 'Popüler', rating: 4.7, sold: 6800 },
    { id: 'gi-10', name: 'Minecraft Kaynak Paketi', description: 'Minecraft için premium görsel kaynak paketi.', image: assets.products.gameItem, price: 45, rating: 4.5, sold: 3200 },
    { id: 'gi-11', name: 'Apex Legends Charm', description: 'Apex Legends silah aksesuarı koleksiyonu.', image: assets.products.gameItem, price: 75, rating: 4.4, sold: 2900 },
    { id: 'gi-12', name: 'Discord Nitro 1 Ay', description: 'Özel emote, yüksek kalite yayın ve daha fazlası.', image: assets.products.creatorPackage, price: 99, badge: 'Sosyal', rating: 4.8, sold: 8900 },
    { id: 'gi-13', name: 'LoL Şampiyonu Paketi', description: 'League of Legends için şampiyon + kaplama paketi.', image: assets.products.gameItem, price: 85, oldPrice: 110, badge: 'İndirim', rating: 4.7, sold: 3700 },
    { id: 'gi-14', name: 'Warzone Operatör Paketi', description: 'Call of Duty Warzone için operatör görünüm paketi.', image: assets.products.gameItem, price: 110, rating: 4.5, sold: 2100 },
    { id: 'gi-15', name: 'Dota 2 Terör Sandığı', description: 'Nadir Dota 2 kozmetik ürünleri içeren sandık.', image: assets.products.gameItem, price: 55, badge: 'Şansını Dene', rating: 4.4, sold: 5400 },
  ],
  'dijital-hizmetler': [
    { id: 'ds-1', name: 'Sunucu Kurulum Hizmeti', description: 'Oyun sunucusu kurulum ve yapılandırma. 48 saat içinde teslim.', image: assets.products.serverService, price: 499, badge: 'Popüler', rating: 4.8, sold: 1250 },
    { id: 'ds-2', name: 'Discord Bot Entegrasyon', description: 'Discord ve Twitch için otomatik moderasyon botu kurulumu.', image: assets.products.serverService, price: 299, oldPrice: 399, badge: 'İndirim', rating: 4.7, sold: 980 },
    { id: 'ds-3', name: 'Özel Mod Paketi', description: 'Popüler oyunlar için özel mod paketi, tam destek dahil.', image: assets.products.creatorPackage, price: 199, rating: 4.6, sold: 2100 },
    { id: 'ds-4', name: 'Hesap Güvenlik Denetimi', description: 'Oyun hesabı güvenlik denetimi ve optimizasyon hizmeti.', image: assets.products.serverService, price: 149, badge: 'Hızlı', rating: 4.9, sold: 560 },
    { id: 'ds-5', name: 'Turnuva Kaydı', description: 'Organize online turnuvaya kayıt ve katılım paketi hizmeti.', image: assets.products.gameItem, price: 75, rating: 4.5, sold: 3400 },
    { id: 'ds-6', name: 'İçerik Üretici Kit', description: 'Logo, banner ve sosyal medya grafikleri. 3 gün teslim.', image: assets.products.creatorPackage, price: 399, oldPrice: 499, badge: 'Premium', rating: 4.8, sold: 780 },
    { id: 'ds-7', name: 'VPN Premium 1 Yıl', description: 'Hızlı ve güvenli VPN hizmeti, 50+ sunucu.', image: assets.products.serverService, price: 249, badge: 'Güvenli', rating: 4.7, sold: 2800 },
    { id: 'ds-8', name: 'Web Hosting 1 Yıl', description: 'SSD disk, ücretsiz SSL ve günlük yedekleme dahil.', image: assets.products.serverService, price: 349, oldPrice: 480, badge: 'İndirim', rating: 4.6, sold: 1100 },
    { id: 'ds-9', name: 'SEO Analiz Raporu', description: 'Kapsamlı web sitesi SEO analizi ve öneri raporu.', image: assets.products.creatorPackage, price: 299, rating: 4.7, sold: 430 },
    { id: 'ds-10', name: 'Sosyal Medya Paketi', description: 'Instagram, Twitter için grafik ve içerik paketi.', image: assets.products.creatorPackage, price: 199, badge: 'Sosyal', rating: 4.6, sold: 1600 },
    { id: 'ds-11', name: 'Discord Sunucu Kurulumu', description: 'Tam donanımlı Discord topluluk sunucusu kurulumu.', image: assets.products.serverService, price: 349, badge: 'Hazır', rating: 4.8, sold: 640 },
    { id: 'ds-12', name: 'Oyun Klan Logosu', description: 'Profesyonel e-spor takım logosu tasarımı, 3 revizyon.', image: assets.products.creatorPackage, price: 299, rating: 4.7, sold: 890 },
    { id: 'ds-13', name: 'Hesap Kurtarma', description: 'Çalınan veya erişilemeyen oyun hesabını kurtarma.', image: assets.products.serverService, price: 199, badge: '7/24', rating: 4.5, sold: 320 },
    { id: 'ds-14', name: 'Oyun Koçluk 1 Saat', description: 'Profesyonel oyuncu tarafından 1 saatlik birebir koçluk.', image: assets.products.serverService, price: 149, badge: 'Pro', rating: 4.9, sold: 1200 },
    { id: 'ds-15', name: 'Banner Tasarım Hizmeti', description: 'Twitch/YouTube için canlı kanal banner tasarımı.', image: assets.products.creatorPackage, price: 129, rating: 4.6, sold: 2100 },
  ],
};

// Default products for unknown slugs
const DEFAULT_PRODUCTS: MockProduct[] = MOCK_PRODUCTS_BY_SLUG['oyun-para'];

// ─── Seed categories fallback (matches server seed) ─────────────────────────
const SEED_CATEGORIES = [
  { id: 1, name: 'Oyun Para Birimleri', slug: 'oyun-para', icon: '🪙', isActive: true, sortOrder: 1, createdAt: new Date() },
  { id: 2, name: 'Hediye Kartları', slug: 'hediye-kartlari', icon: '🎁', isActive: true, sortOrder: 2, createdAt: new Date() },
  { id: 3, name: 'Abonelikler', slug: 'abonelikler', icon: '📺', isActive: true, sortOrder: 3, createdAt: new Date() },
  { id: 4, name: 'Yazılım Lisansları', slug: 'yazilim-lisanslari', icon: '💻', isActive: true, sortOrder: 4, createdAt: new Date() },
  { id: 5, name: 'Oyun İtemleri', slug: 'oyun-itemleri', icon: '🎮', isActive: true, sortOrder: 5, createdAt: new Date() },
  { id: 6, name: 'Dijital Hizmetler', slug: 'dijital-hizmetler', icon: '⚡', isActive: true, sortOrder: 6, createdAt: new Date() },
];

// ─── CategoryProductCard ─────────────────────────────────────────────────────

function CategoryProductCard({ product, onAddToCart, onBuyNow }: {
  product: MockProduct;
  onAddToCart: (p: MockProduct) => void;
  onBuyNow: (p: MockProduct) => void;
}) {
  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  return (
    <article className="cat-product-card">
      <div className="cat-product-img-wrap">
        {product.badge && <span className="cat-badge">{product.badge}</span>}
        {discount > 0 && <span className="cat-discount">-%{discount}</span>}
        <img
          src={product.image}
          alt={product.name}
          className="cat-product-img"
          loading="lazy"
          decoding="async"
          onError={withImageFallback}
        />
        <div className="cat-hover-overlay">
          <button
            className="cat-btn-cart"
            onClick={(e) => { e.stopPropagation(); onAddToCart(product); }}
          >
            <ShoppingCart size={15} />
            Sepete Ekle
          </button>
          <button
            className="cat-btn-buy"
            onClick={(e) => { e.stopPropagation(); onBuyNow(product); }}
          >
            <Zap size={15} />
            Hemen Al
          </button>
        </div>
      </div>

      <div className="cat-product-info">
        <h3 className="cat-product-name">{product.name}</h3>
        <p className="cat-product-desc">{product.description}</p>
        <div className="cat-product-footer">
          <div className="cat-product-price">
            <span className="cat-price-main">{product.price.toLocaleString('tr-TR')} ₺</span>
            {product.oldPrice && (
              <span className="cat-price-old">{product.oldPrice.toLocaleString('tr-TR')} ₺</span>
            )}
          </div>
          <div className="cat-product-meta">
            <span><Star size={12} className="inline" /> {product.rating}</span>
            <span><Clock size={12} className="inline" /> Anlık</span>
          </div>
        </div>
      </div>
    </article>
  );
}

// ─── Categories Page ─────────────────────────────────────────────────────────

export default function Categories() {
  const readParam = (key: string) => {
    if (typeof window === 'undefined') return null;
    return new URLSearchParams(window.location.search).get(key);
  };

  const { data: dbCategories } = trpc.categories.list.useQuery(undefined, { retry: false } as any);
  const categories = (dbCategories && dbCategories.length > 0) ? dbCategories : SEED_CATEGORIES;

  const [activeSlug, setActiveSlug] = useState<string>(() => readParam('cat') ?? 'oyun-para');
  const [sort, setSort] = useState<string>(() => readParam('sort') ?? 'popular');
  const [minPrice, setMinPrice] = useState<string>(() => readParam('min') ?? '');
  const [maxPrice, setMaxPrice] = useState<string>(() => readParam('max') ?? '');
  const [quickFilter, setQuickFilter] = useState<string>(() => readParam('filter') ?? 'all');
  const { addToCart } = useCart();

  useEffect(() => {
    if (categories.length > 0 && !categories.some(c => c.slug === activeSlug)) {
      setActiveSlug(categories[0].slug);
    }
  }, [categories, activeSlug]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    params.set('cat', activeSlug);
    params.set('sort', sort);
    minPrice ? params.set('min', minPrice) : params.delete('min');
    maxPrice ? params.set('max', maxPrice) : params.delete('max');
    quickFilter !== 'all' ? params.set('filter', quickFilter) : params.delete('filter');
    window.history.replaceState(null, '', `${window.location.pathname}?${params.toString()}`);
  }, [activeSlug, sort, minPrice, maxPrice, quickFilter]);

  const currentCategory = categories.find(c => c.slug === activeSlug) ?? categories[0];
  const { data: categoryFilters = [] } = trpc.categories.filters.useQuery(
    { categoryId: currentCategory?.id ?? 0 },
    { enabled: !!currentCategory?.id, retry: false } as any,
  );

  const baseProducts = MOCK_PRODUCTS_BY_SLUG[currentCategory?.slug ?? ''] ?? DEFAULT_PRODUCTS;
  const products = useMemo(() => {
    let list = [...baseProducts];
    const min = Number(minPrice);
    const max = Number(maxPrice);
    if (!Number.isNaN(min) && minPrice) list = list.filter(p => p.price >= min);
    if (!Number.isNaN(max) && maxPrice) list = list.filter(p => p.price <= max);
    if (quickFilter === 'discounted') list = list.filter(p => !!p.oldPrice);
    if (quickFilter === 'popular') list = list.filter(p => p.sold >= 3000 || p.badge === 'Popüler' || p.badge === 'Çok Satan');

    if (sort === 'price_asc') list.sort((a, b) => a.price - b.price);
    else if (sort === 'price_desc') list.sort((a, b) => b.price - a.price);
    else if (sort === 'newest') list.sort((a, b) => b.id.localeCompare(a.id));
    else list.sort((a, b) => b.sold - a.sold);
    return list;
  }, [baseProducts, minPrice, maxPrice, quickFilter, sort]);

  const resetFilters = () => {
    setMinPrice('');
    setMaxPrice('');
    setQuickFilter('all');
    setSort('popular');
  };

  const handleAddToCart = (product: MockProduct) => {
    addToCart({
      productKey: product.id,
      productName: product.name,
      productImage: product.image,
      productPrice: product.price,
    });
    toast.success(`"${product.name}" sepete eklendi!`, { duration: 2000 });
  };

  const handleBuyNow = (product: MockProduct) => {
    addToCart({
      productKey: product.id,
      productName: product.name,
      productImage: product.image,
      productPrice: product.price,
    });
    toast.success(`"${product.name}" sepete eklendi! Ödemeye yönlendiriliyorsunuz...`, { duration: 3000 });
  };

  return (
    <div className="site-shell">
      <Header />

      <main className="flex-1">
        <section className="cat-page-header">
          <div className="container">
            <h1 className="cat-page-title">Kategoriler</h1>
            <p className="cat-page-sub">Tüm dijital ürünleri kategoriye göre keşfet</p>
          </div>
        </section>

        <div className="container cat-layout">
          <nav className="cat-tabs" role="tablist" aria-label="Ürün kategorileri">
            {categories.map(cat => (
              <button
                key={cat.id}
                role="tab"
                aria-selected={activeSlug === cat.slug}
                className={`cat-tab${activeSlug === cat.slug ? ' cat-tab-active' : ''}`}
                onClick={() => setActiveSlug(cat.slug)}
              >
                <span className="cat-tab-icon">{cat.icon}</span>
                <span className="cat-tab-label">{cat.name}</span>
              </button>
            ))}
          </nav>

          <div className="cat-content">
            <aside className="cat-filter-sidebar" aria-label="Kategori filtreleri">
              <div className="cat-filter-card">
                <div className="cat-filter-title">Filtreler</div>
                <label className="cat-filter-label">Minimum fiyat</label>
                <input className="cat-filter-input" inputMode="numeric" value={minPrice} onChange={e => setMinPrice(e.target.value)} placeholder="0 ₺" />
                <label className="cat-filter-label">Maksimum fiyat</label>
                <input className="cat-filter-input" inputMode="numeric" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} placeholder="500 ₺" />

                <label className="cat-filter-label">Hızlı filtre</label>
                <select className="cat-filter-input" value={quickFilter} onChange={e => setQuickFilter(e.target.value)}>
                  <option value="all">Tüm ürünler</option>
                  <option value="popular">Popüler ürünler</option>
                  <option value="discounted">İndirimli ürünler</option>
                </select>

                {categoryFilters.length > 0 && (
                  <div className="cat-db-filter-list">
                    <div className="cat-filter-label">DB filtreleri</div>
                    {categoryFilters.slice(0, 6).map(filter => (
                      <span key={filter.id} className="cat-db-filter-pill">{filter.label}</span>
                    ))}
                  </div>
                )}

                <button className="cat-filter-reset" onClick={resetFilters}>Filtreleri temizle</button>
              </div>
            </aside>

            <section className="cat-grid-section">
              <div className="cat-grid-header">
                <div>
                  <h2 className="cat-grid-title">
                    {currentCategory?.icon} {currentCategory?.name}
                  </h2>
                  <span className="cat-grid-count">{products.length} ürün</span>
                </div>
                <select className="cat-sort-select" value={sort} onChange={e => setSort(e.target.value)} aria-label="Ürün sıralama">
                  <option value="popular">Popüler</option>
                  <option value="newest">En yeni</option>
                  <option value="price_asc">Fiyat artan</option>
                  <option value="price_desc">Fiyat azalan</option>
                </select>
              </div>

              <div className="cat-product-grid">
              {products.map(product => (
                <CategoryProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                  onBuyNow={handleBuyNow}
                />
              ))}
              {products.length === 0 && (
                <div className="cat-empty-state">Bu filtrelere uygun ürün bulunamadı.</div>
              )}
            </div>
          </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
