# Dijital Pazaryeri — Kablolama ve Sırali Kodlama Plani

## 0) Mevcut durum — zip audit sonucu

Proje artık tek katmanli calisir yapida gorunuyor:

- `package.json` dev script: `server/_core/index.ts`
- frontend giris: `client/src/main.tsx`
- app route girisi: `client/src/App.tsx`
- tRPC client: `client/src/lib/trpc.ts`
- tRPC ana router: `server/routers.ts`
- DB yardimcilari: `server/db.ts`
- DB semasi: `drizzle/schema.ts`
- router modulleri: `server/routers/*.ts`

Replit'in yaptigi islerin ana sonucu:

- Ic ice klasor sorunu buyuk oranda duzeltilmis.
- `server/routers.ts` modul combiner haline getirilmis.
- `server/routers/` altinda auth, cart, product, category, wallet, order, support, message, search, seller, admin router dosyalari var.
- `drizzle/schema.ts` genisletilmis; kategori, urun, satici, magaza, sepet, siparis, cuzdan, odeme, destek, mesaj, bildirim, admin log gibi temel tablolar eklenmis.
- `client/src/App.tsx` icine `/cart`, `/wallet`, `/orders`, `/buyer`, `/messages`, `/notifications`, `/search`, `/deals`, `/help`, `/marketplace` route'lari eklenmis.
- Kategori sistemi tRPC'ye baglanmis: `Categories.tsx`, `Home.tsx`, `SellerAddProduct.tsx`, `CategorySection.tsx`.
- `/categories` grid tarafinda 5 kolon hedefi icin CSS degistirilmis.

## 1) Ana kablolama haritasi

### Frontend akis

`client/src/main.tsx`
→ `trpc.Provider`
→ `QueryClientProvider`
→ `App`
→ `CartProvider`
→ `Router`
→ sayfalar

### Route haritasi

`client/src/App.tsx`

- `/` → `Home`
- `/categories` → `Categories`
- `/marketplace` → `MarketplacePage`
- `/deals` → `DealsPage`
- `/help` → `HelpPage`
- `/search` → `SearchPage`
- `/product/:id` → `ProductDetail`
- `/auth`, `/login`, `/register` → `Auth`
- `/verify-email` → `VerifyEmail`
- `/select-role` → `SelectRole`
- `/cart` → `CartPage`
- `/wallet` → `WalletPage`
- `/orders`, `/buyer` → `OrdersPage`
- `/messages` → `MessagesPage`
- `/notifications` → `NotificationsPage`
- `/seller/add-product` → `SellerAddProduct`
- `/seller`, `/seller/:rest*` → `SellerPanel`
- `/admin/login` → `AdminLogin`
- `/admin`, `/admin/:rest*` → `AdminDashboard`

### tRPC kablolama

`client/src/lib/trpc.ts`
→ type olarak `server/routers.ts` icindeki `AppRouter`'i kullanir.

`server/routers.ts`
→ su router'lari birlestirir:

- `auth`
- `cart`
- `products`
- `categories`
- `wallet`
- `orders`
- `support`
- `messages`
- `search`
- `seller`
- `admin`

### DB kablolama

`server/routers/*.ts`
→ gercek DB islemleri icin `server/db.ts` fonksiyonlarini cagirmali.

Su an gercek DB'ye bagli olanlar:

- Auth temel akisi: kismen
- Email verification: kismen
- Products create/getSeller/getById: kismen
- Cart get/add/remove/update/clear: kismen
- Categories list/listAll/create/update/delete/toggle/subcategory: kismen

Su an placeholder / bos veri donenler:

- wallet
- orders
- support
- messages
- search
- seller stats/profile/orders
- admin dashboard/users/products/orders/payments/disputes/logs
- product list filtreleme

## 2) Oncelikli riskler

### Risk 1 — CartProvider public sayfalarda login redirect yapabilir

`App.tsx` icinde `CartProvider` tum siteyi sariyor.
`CartContext.tsx` icinde `trpc.cart.get.useQuery()` her sayfada calisir.
`cart.get` protectedProcedure oldugu icin giris yapmamis kullanicida unauthorized hatasi uretir.
`main.tsx` global error handler unauthorized hatasinda login'e yonlendirir.

Bu, anasayfa ve kategori sayfalarinda ziyaretci deneyimini bozabilir.

Ilk duzeltme:

- Ya `cart.get` publicProcedure yapilip `ctx.user` yoksa `[]` dondurulecek.
- Ya da `CartProvider` once `auth.me` ile user var mi bakip cart query'yi sadece user varsa calistiracak.

Minimum ve guvenli tercih: `cart.get` public olsun, user yoksa bos sepet dondursun; add/remove/update/clear protected kalsin.

### Risk 2 — Schema genis ama migration/DB uyumu net degil

`drizzle/schema.ts` genisletilmis ama var olan migration dosyalari ile tam uyum kesin degil.
DB baglandiginda tablo eksikleri veya kolon uyusmazliklari cikabilir.

Ilk kontrol:

- `drizzle-kit generate` ve `drizzle-kit migrate` calisma durumu.
- MySQL uyumlu kolon adlari.
- Var olan tablo/kolonlar bozulmadan eklemeli migration.

### Risk 3 — Bir cok endpoint var ama gercek DB fonksiyonuna bagli degil

Router dosyalari olusturulmus ama wallet/order/support/message/admin/search gibi kisimlar su an bos veri donuyor.
Bu iyi bir iskelet ama henuz urun degil.

### Risk 4 — ProductDetail hala statik

`ProductDetail.tsx` su an `trpc.products.getById` kullanmiyor; sabit product objesi ile render ediyor.

### Risk 5 — Bulk upload frontend var, backend yok

`BulkUploadSection.tsx` Excel parse, 500 satir siniri ve preview tarafini yapiyor; `handleUpload` sadece timeout ile done yapiyor.
Backend'e ve `bulkUploadJobs` tablosuna bagli degil.

## 3) Kodlama sirasi — hicbir seyi bozmadan

### Faz 1 — Stabilizasyon ve kablo guvenligi

Amac: Mevcut preview bozulmasin, public sayfalar acilsin.

1. `CartContext` / `cartRouter` login redirect riskini duzelt.
2. `categories.list` ve `categories.listAll` fallback davranisini koru.
3. `App.tsx` route'lari kontrol et; eksik import/route yoksa dokunma.
4. `pnpm check` / build hatalarini temizle.

Degisecek muhtemel dosyalar:

- `server/routers/cartRouter.ts`
- `client/src/contexts/CartContext.tsx` gerekirse
- sadece hata cikarsa `client/src/main.tsx`

### Faz 2 — Kategori/filtreyi tamamlama

Amac: kategori sistemi gercek ana kaynak olsun.

1. `categoryFilters` icin backend CRUD ekle.
2. `CategorySection.tsx` icine filtre grubu/secenek yonetimi ekle.
3. `SellerAddProduct.tsx` secilen kategoriye gore alt kategori ve filtre alanlarini getirsin.
4. `Categories.tsx` URL query + sol filtre sidebar + ust siralama bar tamamlanacak.
5. Mobil filtre drawer/bottom sheet eklenecek.

Degisecek muhtemel dosyalar:

- `server/db.ts`
- `server/routers/categoryRouter.ts`
- `client/src/components/admin/CategorySection.tsx`
- `client/src/pages/SellerAddProduct.tsx`
- `client/src/pages/Categories.tsx`
- `client/src/index.css`

### Faz 3 — Product list ve ProductDetail API baglantisi

Amac: urunler artik tek tek mock objeden degil API'den gelsin.

1. `products.list` gercek DB sorgusuna baglanacak.
2. `products.getById` zaten var; `ProductDetail.tsx` buna baglanacak.
3. `/categories` urun grid'i API'den veri alacak; veri yoksa mevcut 15'li demo fallback kalacak.
4. `ProductDetail` icinde gorseller, varyantlar, teslimat, satici karti, yorum ve benzer urun alanlari veri geldikce gosterilecek.

Degisecek muhtemel dosyalar:

- `server/db.ts`
- `server/routers/productRouter.ts`
- `client/src/pages/Categories.tsx`
- `client/src/pages/ProductDetail.tsx`

### Faz 4 — Seller panel ve urun ekleme gercek akisi

Amac: satici panelindeki mock urunler gercek veriye gecsin.

1. `SellerPanel.tsx` urunlerim bolumu `products.getSellerProducts` ile beslenecek.
2. `SellerAddProduct.tsx` categoryId/subCategoryId/filterValues destekleyecek.
3. Otomatik teslimat kod havuzu backend'e baglanacak.
4. Satici sadece kendi magaza/urunlerini gorsun.

Degisecek muhtemel dosyalar:

- `client/src/pages/SellerPanel.tsx`
- `client/src/pages/SellerAddProduct.tsx`
- `server/routers/productRouter.ts`
- `server/db.ts`
- gerekirse `drizzle/schema.ts`

### Faz 5 — Bulk upload backend

Amac: Excel yukleme gercek DB'ye yazsin.

1. `BulkUploadSection.tsx` upload mutation cagirsin.
2. Backend Excel satirlarini tekrar validate etsin.
3. 500 satir siniri backend'de de zorunlu olsun.
4. Hatali satirlar DB'ye yazilmasin.
5. Sonuc `bulkUploadJobs` tablosuna kaydedilsin.

Degisecek muhtemel dosyalar:

- `client/src/components/admin/BulkUploadSection.tsx`
- `server/routers/productRouter.ts` veya yeni `bulkUploadRouter.ts`
- `server/db.ts`
- `drizzle/schema.ts` gerekirse

### Faz 6 — Cart / Orders / Wallet gercek veri

Amac: alici akisi gercek calissin.

1. Sepet public sayfalari bozmadan protected islemlerle devam etsin.
2. Siparis olusturma backend'e baglansin.
3. Siparis kalemleri / teslimatlar / odeme durumu ekranda gorunsun.
4. Cuzdan bakiyesi ve hareketleri DB'den gelsin.
5. Escrow / komisyon iskeleti aktif hale gelsin.

Degisecek muhtemel dosyalar:

- `server/routers/cartRouter.ts`
- `server/routers/orderRouter.ts`
- `server/routers/walletRouter.ts`
- `server/db.ts`
- `client/src/pages/CartPage.tsx`
- `client/src/pages/OrdersPage.tsx`
- `client/src/pages/WalletPage.tsx`

### Faz 7 — Admin panel gercek data

Amac: admin dashboard mocktan ciksin.

1. Dashboard sayaclari DB'den gelsin.
2. Kullanicilar, urunler, siparisler, odemeler, destek, uyusmazlik, loglar endpointlere baglansin.
3. Suspend/ban/resolve/updateSetting islemleri gercek DB yazsin.
4. Risk ve yasakli kelime kontrolleri urun ekleme/yukleme akisini etkileyecek sekilde baglansin.

Degisecek muhtemel dosyalar:

- `server/routers/adminRouter.ts`
- `server/db.ts`
- `client/src/pages/AdminDashboard.tsx`
- admin componentleri

### Faz 8 — Mesaj / destek / bildirim

Amac: temel destek ve bildirim sistemi calissin.

1. Support ticket create/list/detail/reply DB'ye baglanacak.
2. Messages conversation/list/send/read DB'ye baglanacak.
3. Notifications list/markRead DB'ye baglanacak.
4. Siparis/uyusmazlik baglantilari eklenecek.

Degisecek muhtemel dosyalar:

- `server/routers/supportRouter.ts`
- `server/routers/messageRouter.ts`
- `server/db.ts`
- `client/src/pages/MessagesPage.tsx`
- `client/src/pages/NotificationsPage.tsx`
- `client/src/pages/HelpPage.tsx`

## 4) Simdiki net kodlama hedefi

Ilk kodlanacak sey:

1. Public sayfalarda login redirect riskini duzelt.
2. Build/typecheck yap.
3. Hata yoksa kategori filtre CRUD ve `/categories` filtre UI fazina gec.

Neden once bu?

Cunku sepet provider tum app'i sardigi icin kucuk bir auth hatasi butun siteyi kullanilamaz hale getirebilir. Once omurga sabitlenmeli, sonra yeni ozellik eklenmeli.

## 5) Rapor formati

Her faz sonunda sadece su rapor verilecek:

1. Degisen dosyalar
2. Ne kablolandi?
3. Mock kalan yerler
4. Build/test sonucu
5. Siradaki faz

## 8) Bu paketle tamamlanan kodlama fazi

Tamamlananlar:

1. `cart.get` public hale getirildi; kullanici yoksa bos sepet donuyor.
2. `CartContext` misafir sepetini `localStorage` ile calistiracak sekilde stabil hale getirildi.
3. `categoryFilters` icin DB fonksiyonlari eklendi.
4. `categoryRouter` icine public filtre listeleme ve admin filtre CRUD endpointleri eklendi.
5. `/categories` sayfasina sol filtre paneli, ust siralama, URL query senkronu ve filtrelenmis grid eklendi.
6. `ProductDetail` artik sayfadaki id numeric ise `products.getById` API'sinden veri cekiyor; veri yoksa mevcut fallback tasarimi koruyor.
7. `products.list` placeholder olmaktan cikarilip DB sorgusuna baglandi; DB yoksa guvenli bos veri donuyor.

Devam sirasi:

1. `CategorySection.tsx` icine filtre grubu/secenek yonetim UI'si ekle.
2. `SellerAddProduct.tsx` icinde secilen kategoriye gore DB filtre alanlarini formda goster.
3. `/categories` grid'ini API urunleri + demo fallback hibrit hale getir.
4. `BulkUploadSection` backend'e baglanip `bulkUploadJobs` tablosuna yazilsin.
5. `wallet/orders/support/messages/admin` routerlari gercek DB fonksiyonlariyla doldurulsun.
