import type { SyntheticEvent } from 'react';

const BASE = '/assets/all/site-ready-webp-q95-ayni-klasor-yapisi';
const GFX1 = `${BASE}/green-screen-ui-assetleri-seffaf-png-croplanmis`;
const GFX3 = `${BASE}/green-screen-ui-assetleri-seffaf-png-croplanmis3`;
const GFX4 = `${BASE}/green-screen-ui-assetleri-seffaf-png-croplanmis4/green_screen_ui_assetleri_seffaf_png_croplanmis`;

export const assets = {
  fallback: `${BASE}/hero2.webp`,
  hero: {
    primary: `${BASE}/hero1.webp`,
    secondary: `${BASE}/hero2.webp`,
    tertiary: `${BASE}/heor3.webp`,
  },
  ai: {
    robot: `${GFX1}/ai-alisveris-asistani/ai-alisveris-asistani-robot-maskot-dost-canlisi-oyun-pazaryeri-yardimci-ikon.webp`,
    personal: `${GFX1}/ai-alisveris-asistani/ai-alisveris-asistani-kisisel-oneri-profil-robot-rozet-yildizli-ikon.webp`,
    budget: `${GFX1}/ai-alisveris-asistani/ai-alisveris-asistani-butceye-uygun-oneri-cuzdan-sihirli-yildiz-ikon.webp`,
    cheapest: `${GFX1}/ai-alisveris-asistani/ai-alisveris-asistani-en-ucuz-urun-buyutec-fiyat-etiketi-arama-ikon.webp`,
    trusted: `${GFX1}/ai-alisveris-asistani/ai-alisveris-asistani-guvenilir-satici-kalkan-yildiz-magaza-koruma-ikon.webp`,
    region: `${GFX1}/ai-alisveris-asistani/ai-alisveris-asistani-bolge-uyumlulugu-dunya-konum-pinleri-global-ikon.webp`,
    stock: `${GFX1}/ai-alisveris-asistani/ai-alisveris-asistani-stok-fiyat-kontrolu-grafik-kutu-coin-ikon.webp`,
  },
  products: {
    gameCurrency:  `${GFX4}/urun-tipi-gorselleri/urun-tipi-gorselleri-jenerik-oyun-parasi-kaskli-coin-kart-gorseli.webp`,
    gameCurrencyAlt: `${GFX4}/urun-tipi-gorselleri/urun-tipi-gorselleri-oyun-parasi-kaskli-sandik-coin-varyasyon.webp`,
    steam:         `${GFX4}/urun-tipi-gorselleri/urun-tipi-gorselleri-oyun-magazasi-cuzdan-kodu-mavi-gamepad-karti.webp`,
    steamWallet:   `${GFX4}/urun-tipi-gorselleri/urun-tipi-gorselleri-oyun-magazasi-cuzdan-kodu-mavi-wallet-kart-varyasyon.webp`,
    valorant:      `${GFX4}/urun-tipi-gorselleri/urun-tipi-gorselleri-rekabetci-oyun-kredisi-kirmizi-enerji-kristali-karti.webp`,
    valorantAlt:   `${GFX4}/urun-tipi-gorselleri/urun-tipi-gorselleri-rekabetci-oyun-kredisi-kirmizi-kristal-kart-varyasyon.webp`,
    xbox:          `${GFX4}/urun-tipi-gorselleri/urun-tipi-gorselleri-oyun-abonelik-karti-yesil-grup-ikonlu.webp`,
    entertainment: `${GFX4}/urun-tipi-gorselleri/urun-tipi-gorselleri-dijital-eglence-abonelik-karti-kirmizi-play-simgeli.webp`,
    giftCard:      `${GFX4}/urun-tipi-gorselleri/urun-tipi-gorselleri-mavi-oyun-hediye-karti-geometrik-sekiller.webp`,
    appGiftCard:   `${GFX4}/urun-tipi-gorselleri/urun-tipi-gorselleri-renkli-uygulama-hediye-karti-ucgen-simge.webp`,
    license:       `${GFX4}/urun-tipi-gorselleri/urun-tipi-gorselleri-isletim-sistemi-lisans-karti-mavi-teknoloji-zemini.webp`,
    office:        `${GFX4}/urun-tipi-gorselleri/urun-tipi-gorselleri-ofis-yazilim-lisans-karti-turuncu-kup-simgeli.webp`,
    antivirus:     `${GFX4}/urun-tipi-gorselleri/urun-tipi-gorselleri-antivirus-lisans-karti-kalkan-anahtar-guvenlik.webp`,
    gameItem:      `${GFX4}/urun-tipi-gorselleri/urun-tipi-gorselleri-oyun-itemi-skin-kutusu-siyah-altin-kasa.webp`,
    serverService: `${GFX4}/urun-tipi-gorselleri/urun-tipi-gorselleri-topluluk-sunucu-kurulum-hizmeti-kalkan-server-globe.webp`,
    creatorPackage:`${GFX4}/urun-tipi-gorselleri/urun-tipi-gorselleri-yayinci-overlay-paketi-mor-neon-ekran-cercevesi.webp`,
    music:         `${GFX4}/urun-tipi-gorselleri/urun-tipi-gorselleri-muzik-abonelik-karti-yesil-nota-simgeli.webp`,
  },
  sellers: {
    fastSeller:   `${GFX4}/satici-karti-gorselleri/satici-karti-gorselleri-hizli-satici-roketli-magaza-avatar-rozeti.webp`,
    fastSellerAlt:`${GFX4}/satici-karti-gorselleri/satici-karti-gorselleri-hizli-satici-roketli-magaza-mavi-varyasyon-rozeti.webp`,
    steamExpert:  `${GFX4}/satici-karti-gorselleri/satici-karti-gorselleri-oyun-cuzdani-uzmani-coin-wallet-mavi-avatar-varyasyon.webp`,
    valorantPro:  `${GFX4}/satici-karti-gorselleri/satici-karti-gorselleri-rekabetci-kristal-uzmani-mor-enerji-avatar-rozeti.webp`,
    xboxCenter:   `${GFX4}/satici-karti-gorselleri/satici-karti-gorselleri-abonelik-merkezi-kral-tacli-kullanici-avatar-varyasyon.webp`,
    trusted:      `${GFX4}/satici-karti-gorselleri/satici-karti-gorselleri-genel-satici-magaza-kalkan-mavi-avatar-rozeti.webp`,
    star:         `${GFX4}/satici-karti-gorselleri/satici-karti-gorselleri-genel-satici-magaza-yildiz-altin-avatar-rozeti.webp`,
    premium:      `${GFX4}/satici-karti-gorselleri/satici-karti-gorselleri-abonelik-merkezi-dongu-gamepad-avatar-rozeti.webp`,
  },
  badges: {
    discount:         `${GFX1}/urun-karti-rozetleri/urun-karti-rozetleri-indirim-etiketi-yuzde-isaretli-turuncu-rozet.webp`,
    campaign:         `${GFX1}/urun-karti-rozetleri/urun-karti-rozetleri-kampanyali-indirim-etiketi-parilti-detayli-rozet.webp`,
    autoDelivery:     `${GFX1}/urun-karti-rozetleri/urun-karti-rozetleri-otomatik-teslimat-simsek-kod-karti-hizli-rozet.webp`,
    autoDeliveryBlue: `${GFX1}/urun-karti-rozetleri/urun-karti-rozetleri-otomatik-teslimat-simsek-kod-karti-mavi-rozet.webp`,
    verifiedSeller:   `${GFX1}/urun-karti-rozetleri/urun-karti-rozetleri-dogrulanmis-satici-magaza-onay-muhur-rozet.webp`,
    trustedSeller:    `${GFX1}/urun-karti-rozetleri/urun-karti-rozetleri-guvenilir-satici-kalkan-yildiz-ikonlu-rozet.webp`,
    fastSeller:       `${GFX1}/urun-karti-rozetleri/urun-karti-rozetleri-hizli-satici-magaza-roket-ikonlu-mavi-rozet.webp`,
    premium:          `${GFX1}/urun-karti-rozetleri/urun-karti-rozetleri-premium-tac-yildiz-ikonlu-altin-rozet.webp`,
    stock:            `${GFX1}/urun-karti-rozetleri/urun-karti-rozetleri-stokta-var-kutu-onay-isaretli-yesil-rozet.webp`,
    lastStock:        `${GFX1}/urun-karti-rozetleri/urun-karti-rozetleri-son-stok-kutu-unlem-isaretli-sari-rozet.webp`,
    bestseller:       `${GFX1}/urun-karti-rozetleri/urun-karti-rozetleri-cok-satan-yukselen-grafik-alevli-rozet.webp`,
    newListing:       `${GFX1}/urun-karti-rozetleri/urun-karti-rozetleri-yeni-ilan-parlak-yeni-kart-simgeli-rozet.webp`,
  },
  trust: {
    securePayment: `${GFX3}/odeme-cuzdan-guven/odeme-cuzdan-guven-kredi-karti-odeme-kalkan-onay-ikonu.webp`,
    cardSecurity:  `${GFX3}/odeme-cuzdan-guven/odeme-cuzdan-guven-kredi-karti-guvenligi-temassiz-kilitli-kalkan-ikonu.webp`,
    escrow:        `${GFX3}/odeme-cuzdan-guven/odeme-cuzdan-guven-escrow-odeme-havuzu-kilitli-kasa-ikonu.webp`,
    wallet:        `${GFX3}/odeme-cuzdan-guven/odeme-cuzdan-guven-cuzdan-bakiyesi-kartli-mavi-cuzdan-ikonu.webp`,
    deliveredCode: `${GFX3}/odeme-cuzdan-guven/odeme-cuzdan-guven-kod-teslim-edildi-zarf-kod-karti-ikonu.webp`,
    buyerApproval: `${GFX3}/odeme-cuzdan-guven/odeme-cuzdan-guven-alici-onayi-kullanici-kalkan-onay-ikonu.webp`,
    dispute:       `${GFX3}/odeme-cuzdan-guven/odeme-cuzdan-guven-uyusmazlik-merkezi-terazi-uyari-kalkani-ikonu.webp`,
    twoFactor:     `${GFX3}/odeme-cuzdan-guven/odeme-cuzdan-guven-iki-faktor-dogrulama-telefon-kilit-kalkan-ikonu.webp`,
    emailVerify:   `${GFX3}/odeme-cuzdan-guven/odeme-cuzdan-guven-eposta-dogrulama-zarf-kalkan-onay-ikonu.webp`,
  },
  backgrounds: {
    category: `${GFX4}/kart-ve-kutu-zeminleri/kart-ve-kutu-zeminleri-kategori-karti-mavi-teknoloji-ui-zemini.webp`,
    product:  `${GFX4}/kart-ve-kutu-zeminleri/kart-ve-kutu-zeminleri-urun-karti-siyah-altin-premium-ui-zemini.webp`,
    deal:     `${GFX4}/kart-ve-kutu-zeminleri/kart-ve-kutu-zeminleri-firsat-karti-turuncu-enerji-ui-zemini.webp`,
    trust:    `${GFX4}/kart-ve-kutu-zeminleri/kart-ve-kutu-zeminleri-guven-kutusu-turkuaz-kalkan-ui-zemini.webp`,
    payment:  `${GFX4}/kart-ve-kutu-zeminleri/kart-ve-kutu-zeminleri-odeme-kutusu-mor-neon-ui-zemini.webp`,
    instant:  `${GFX4}/kart-ve-kutu-zeminleri/kart-ve-kutu-zeminleri-aninda-teslimat-karti-mavi-simsek-ui-zemini.webp`,
  },
  micro: {
    coin:      `${GFX1}/mikro-animasyon-objeleri/mikro-animasyon-objeleri-parlayan-coin-altin-yildiz-isikli-kucuk-obje.webp`,
    lightning: `${GFX1}/mikro-animasyon-objeleri/mikro-animasyon-objeleri-kucuk-yildirim-altin-enerji-parcali-animasyon-obje.webp`,
    lock:      `${GFX1}/mikro-animasyon-objeleri/mikro-animasyon-objeleri-kucuk-kilit-mavi-beyaz-guvenlik-anahtar-deligi-obje.webp`,
    check:     `${GFX1}/mikro-animasyon-objeleri/mikro-animasyon-objeleri-kucuk-yesil-tik-parlak-onay-isareti-obje.webp`,
    star:      `${GFX1}/mikro-animasyon-objeleri/mikro-animasyon-objeleri-kucuk-yildiz-altin-parlak-bes-koseli-obje.webp`,
  },
  empty: {
    noResults: `${GFX3}/bos-durum-gorselleri/bos-durum-gorselleri-arama-sonucu-yok-buyutec-carpili-ikonu.webp`,
    emptyCart: `${GFX3}/bos-durum-gorselleri/bos-durum-gorselleri-sepet-bos-alisveris-arabasi-podyum-ikonu.webp`,
    payFail:   `${GFX3}/bos-durum-gorselleri/bos-durum-gorselleri-odeme-basarisiz-cuzdan-kart-carpili-ikonu.webp`,
    payOk:     `${GFX3}/bos-durum-gorselleri/bos-durum-gorselleri-odeme-basarili-cuzdan-kart-onayli-ikonu.webp`,
  },
};

export type AssetPath = string;
export const imageFallback = assets.fallback;

export function withImageFallback(event: SyntheticEvent<HTMLImageElement, Event>) {
  const target = event.currentTarget;
  if (target.src.endsWith(imageFallback)) return;
  target.src = imageFallback;
}
