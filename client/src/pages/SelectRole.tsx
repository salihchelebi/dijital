import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useLocation } from 'wouter';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { trpc } from '@/lib/trpc';

export default function SelectRole() {
  const [, setLocation] = useLocation();
  const [selectedRole, setSelectedRole] = useState<'buyer' | 'seller' | null>(null);
  const [loading, setLoading] = useState(false);

  const setRoleMutation = trpc.auth.setRole.useMutation();

  const handleSelectRole = async () => {
    if (!selectedRole) return;

    setLoading(true);
    try {
      const result = await setRoleMutation.mutateAsync({ role: selectedRole });
      if (result.success) {
        if (selectedRole === 'seller') {
          setLocation('/seller/add-product');
        } else {
          setLocation('/');
        }
      }
    } catch (error) {
      console.error('Role selection error:', error);
      alert('Rol seçimi sırasında hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Header />

      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-2xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-white mb-4">Rolünüzü Seçin</h1>
            <p className="text-slate-400 text-lg">
              Dijital Pazaryeri'nde nasıl kullanmak istediğinizi seçin
            </p>
          </div>

          {/* Role Cards */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Buyer Card */}
            <Card
              onClick={() => setSelectedRole('buyer')}
              className={`p-8 cursor-pointer transition-all border-2 ${
                selectedRole === 'buyer'
                  ? 'bg-blue-600/20 border-blue-500'
                  : 'bg-slate-800 border-slate-700 hover:border-slate-600'
              }`}
            >
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600/20 rounded-full mb-4">
                  <svg
                    className="w-8 h-8 text-blue-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                    />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">Alıcı</h2>
                <p className="text-slate-400 mb-4">
                  Dijital ürünleri keşfedin ve satın alın
                </p>
                <ul className="text-left text-sm text-slate-300 space-y-2">
                  <li className="flex items-center">
                    <span className="text-green-400 mr-2">✓</span>
                    Ürünleri keşfet
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-400 mr-2">✓</span>
                    Güvenli satın al
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-400 mr-2">✓</span>
                    Anında teslimat
                  </li>
                </ul>
              </div>
            </Card>

            {/* Seller Card */}
            <Card
              onClick={() => setSelectedRole('seller')}
              className={`p-8 cursor-pointer transition-all border-2 ${
                selectedRole === 'seller'
                  ? 'bg-purple-600/20 border-purple-500'
                  : 'bg-slate-800 border-slate-700 hover:border-slate-600'
              }`}
            >
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-600/20 rounded-full mb-4">
                  <svg
                    className="w-8 h-8 text-purple-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                    />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">Satıcı</h2>
                <p className="text-slate-400 mb-4">
                  Dijital ürünler satın ve para kazanın
                </p>
                <ul className="text-left text-sm text-slate-300 space-y-2">
                  <li className="flex items-center">
                    <span className="text-green-400 mr-2">✓</span>
                    Ürün ekle
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-400 mr-2">✓</span>
                    Otomatik teslimat
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-400 mr-2">✓</span>
                    Kazanç takibi
                  </li>
                </ul>
              </div>
            </Card>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <Button
              onClick={() => setLocation('/')}
              variant="outline"
              className="flex-1 border-slate-600 text-white hover:bg-slate-700"
            >
              Geri Dön
            </Button>
            <Button
              onClick={handleSelectRole}
              disabled={!selectedRole || loading}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
            >
              {loading ? 'İşleniyor...' : 'Devam Et'}
            </Button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
