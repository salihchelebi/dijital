import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { useLocation } from 'wouter';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { trpc } from '@/lib/trpc';
import { useAuth } from '@/_core/hooks/useAuth';

const FALLBACK_CATEGORIES = [
  { id: 1, name: 'Oyun Para Birimleri', slug: 'oyun-para' },
  { id: 2, name: 'Hediye Kartları', slug: 'hediye-kartlari' },
  { id: 3, name: 'Abonelikler', slug: 'abonelikler' },
  { id: 4, name: 'Yazılım Lisansları', slug: 'yazilim-lisanslari' },
  { id: 5, name: 'Oyun İtemleri', slug: 'oyun-itemleri' },
  { id: 6, name: 'Dijital Hizmetler', slug: 'dijital-hizmetler' },
];

export default function SellerAddProduct() {
  const [, setLocation] = useLocation();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const { data: dbCategories } = trpc.categories.list.useQuery();
  const CATEGORIES = (dbCategories && dbCategories.length > 0) ? dbCategories : FALLBACK_CATEGORIES;
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    price: '',
    stock: '',
    deliveryType: 'auto' as 'auto' | 'manual',
  });

  const createProductMutation = trpc.products.create.useMutation();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.category || !formData.price || !formData.stock) {
      alert('Lütfen tüm zorunlu alanları doldurun');
      return;
    }

    setLoading(true);
    try {
      const result = await createProductMutation.mutateAsync({
        name: formData.name,
        description: formData.description,
        category: formData.category,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
        deliveryType: formData.deliveryType,
      });

      if (result.success) {
        alert('Ürün başarıyla eklendi!');
        setLocation('/seller/products');
      }
    } catch (error) {
      console.error('Product creation error:', error);
      alert('Ürün eklenirken hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  if (!user || user.role !== 'seller') {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <Card className="bg-slate-800 border-slate-700 p-8">
            <p className="text-white text-center">Bu sayfaya erişim izniniz yok</p>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Header />

      <div className="flex-1 px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-white mb-2">Yeni Ürün Ekle</h1>
            <p className="text-slate-400">Dijital pazaryerinize yeni ürün ekleyin</p>
          </div>

          <Card className="bg-slate-800 border-slate-700">
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              {/* Product Name */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Ürün Adı *
                </label>
                <Input
                  type="text"
                  name="name"
                  placeholder="örn: PUBG UC 100"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="bg-slate-700 border-slate-600 text-white placeholder-slate-400"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Açıklama
                </label>
                <textarea
                  name="description"
                  placeholder="Ürün hakkında detaylı bilgi girin"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full bg-slate-700 border border-slate-600 rounded-md px-3 py-2 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Kategori *
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full bg-slate-700 border border-slate-600 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Kategori seçin</option>
                  {CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.slug}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price and Stock Row */}
              <div className="grid md:grid-cols-2 gap-4">
                {/* Price */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Fiyat (TL) *
                  </label>
                  <Input
                    type="number"
                    name="price"
                    placeholder="49.99"
                    step="0.01"
                    min="0"
                    value={formData.price}
                    onChange={handleInputChange}
                    className="bg-slate-700 border-slate-600 text-white placeholder-slate-400"
                  />
                </div>

                {/* Stock */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Stok Miktarı *
                  </label>
                  <Input
                    type="number"
                    name="stock"
                    placeholder="100"
                    min="0"
                    value={formData.stock}
                    onChange={handleInputChange}
                    className="bg-slate-700 border-slate-600 text-white placeholder-slate-400"
                  />
                </div>
              </div>

              {/* Delivery Type */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Teslimat Türü
                </label>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="deliveryType"
                      value="auto"
                      checked={formData.deliveryType === 'auto'}
                      onChange={handleInputChange}
                      className="mr-2"
                    />
                    <span className="text-white">Otomatik Teslimat (Kod havuzu)</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="deliveryType"
                      value="manual"
                      checked={formData.deliveryType === 'manual'}
                      onChange={handleInputChange}
                      className="mr-2"
                    />
                    <span className="text-white">Manuel Teslimat</span>
                  </label>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-4 pt-4">
                <Button
                  type="button"
                  onClick={() => setLocation('/seller/products')}
                  variant="outline"
                  className="flex-1 border-slate-600 text-white hover:bg-slate-700"
                >
                  İptal
                </Button>
                <Button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                >
                  {loading ? 'Ekleniyor...' : 'Ürün Ekle'}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
}
