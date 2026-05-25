import { useState } from 'react';
import { useLocation } from 'wouter';
import { Mail, Lock, User, Phone, Briefcase, Eye, EyeOff, ShoppingBag, Store } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';

type AuthMode = 'login' | 'register';
type UserType = 'buyer' | 'seller' | null;

export default function Auth() {
  const [, setLocation] = useLocation();
  const [mode, setMode] = useState<AuthMode>('login');
  const [userType, setUserType] = useState<UserType>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [profession, setProfession] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const registerMutation = trpc.auth.register.useMutation();
  const loginMutation = trpc.auth.login.useMutation();

  const switchToRegister = () => {
    setMode('register'); setUserType(null);
    setEmail(''); setPassword(''); setFullName(''); setPhone(''); setProfession('');
  };

  const switchToLogin = () => {
    setMode('login'); setUserType(null);
    setEmail(''); setPassword('');
  };

  const handleGoogleLogin = () => {
    window.location.href = '/api/auth/google';
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || !fullName || !phone || !userType) {
      toast.error('Tüm alanları doldurunuz');
      return;
    }
    setIsLoading(true);
    try {
      const result = await registerMutation.mutateAsync({
        email, password, fullName, phone,
        profession: profession || '',
        role: userType === 'seller' ? 'seller' : 'user',
      });
      if (result.success) {
        toast.success('Doğrulama kodu e-postanıza gönderildi.');
        setLocation('/verify-email?email=' + encodeURIComponent(email));
      }
    } catch {
      toast.error('Kayıt başarısız. Lütfen tekrar deneyin.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) { toast.error('E-posta ve şifre gerekli'); return; }
    setIsLoading(true);
    try {
      const result = await loginMutation.mutateAsync({ email, password });
      if (result.success) { toast.success('Giriş başarılı!'); setLocation('/'); }
    } catch {
      toast.error('E-posta veya şifre hatalı.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="site-shell">
      <Header />
      <main className="auth-page">
        <div className="auth-card">

          <div className="auth-brand">
            <span className="brand-mark" style={{ width: 48, height: 48, fontSize: '1.1rem' }}>DP</span>
          </div>

          <h1 className="auth-title">
            {mode === 'login'
              ? 'Giriş Yap'
              : userType
                ? (userType === 'buyer' ? 'Alıcı Hesabı Oluştur' : 'Satıcı Hesabı Oluştur')
                : 'Kayıt Ol'}
          </h1>
          <p className="auth-subtitle">
            {mode === 'login'
              ? 'Hesabınıza giriş yaparak alışverişe devam edin'
              : userType
                ? 'Bilgilerinizi doldurun, hemen başlayın'
                : 'Nasıl bir hesap oluşturmak istiyorsunuz?'}
          </p>

          {/* Google OAuth — her zaman görünür */}
          <button type="button" className="auth-google" onClick={handleGoogleLogin}>
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Google ile Giriş Yap
          </button>

          <div className="auth-divider"><span>veya e-posta ile devam et</span></div>

          {/* Register → user type picker */}
          {mode === 'register' && !userType ? (
            <div className="auth-type-grid">
              <button type="button" className="auth-type-card" onClick={() => setUserType('buyer')}>
                <div className="auth-type-icon auth-type-icon-blue"><ShoppingBag size={24} /></div>
                <strong>Alıcı Hesabı</strong>
                <span>Dijital ürün satın al</span>
              </button>
              <button type="button" className="auth-type-card" onClick={() => setUserType('seller')}>
                <div className="auth-type-icon auth-type-icon-green"><Store size={24} /></div>
                <strong>Satıcı Hesabı</strong>
                <span>Ürün sat, kazanç elde et</span>
              </button>
            </div>
          ) : (
            <form onSubmit={mode === 'login' ? handleLogin : handleRegister} className="auth-form">
              {mode === 'register' && (
                <div className="auth-field">
                  <label className="auth-label">Ad Soyad</label>
                  <div className="auth-input-wrap">
                    <User size={17} className="auth-input-icon" />
                    <input type="text" value={fullName} onChange={e => setFullName(e.target.value)}
                      placeholder="Adınız Soyadınız" className="auth-input" autoComplete="name" />
                  </div>
                </div>
              )}

              <div className="auth-field">
                <label className="auth-label">E-posta Adresi</label>
                <div className="auth-input-wrap">
                  <Mail size={17} className="auth-input-icon" />
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                    placeholder="siz@eposta.com" className="auth-input" autoComplete="email" />
                </div>
              </div>

              <div className="auth-field">
                <label className="auth-label">
                  Şifre
                  {mode === 'login' && (
                    <button type="button" className="auth-forgot">Şifremi unuttum</button>
                  )}
                </label>
                <div className="auth-input-wrap">
                  <Lock size={17} className="auth-input-icon" />
                  <input type={showPassword ? 'text' : 'password'} value={password}
                    onChange={e => setPassword(e.target.value)} placeholder="••••••••"
                    className="auth-input auth-input-pw"
                    autoComplete={mode === 'login' ? 'current-password' : 'new-password'} />
                  <button type="button" className="auth-pw-toggle" onClick={() => setShowPassword(v => !v)} tabIndex={-1}>
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {mode === 'register' && (
                <div className="auth-field">
                  <label className="auth-label">Telefon</label>
                  <div className="auth-input-wrap">
                    <Phone size={17} className="auth-input-icon" />
                    <input type="tel" value={phone} onChange={e => setPhone(e.target.value)}
                      placeholder="+90 5XX XXX XXXX" className="auth-input" autoComplete="tel" />
                  </div>
                </div>
              )}

              {mode === 'register' && userType === 'seller' && (
                <div className="auth-field">
                  <label className="auth-label">İşletme / Meslek Adı</label>
                  <div className="auth-input-wrap">
                    <Briefcase size={17} className="auth-input-icon" />
                    <input type="text" value={profession} onChange={e => setProfession(e.target.value)}
                      placeholder="Mağaza adınız veya mesleğiniz" className="auth-input" />
                  </div>
                </div>
              )}

              <button type="submit" disabled={isLoading} className="auth-submit">
                {isLoading ? 'İşleniyor...' : mode === 'login' ? 'Giriş Yap' : 'Hesap Oluştur'}
              </button>

              {mode === 'register' && (
                <button type="button" onClick={() => setUserType(null)} className="auth-back">
                  ← Hesap türünü değiştir
                </button>
              )}
            </form>
          )}

          <p className="auth-toggle">
            {mode === 'login' ? (
              <>Hesabınız yok mu? <button type="button" onClick={switchToRegister}>Kayıt Ol</button></>
            ) : (
              <>Zaten hesabınız var mı? <button type="button" onClick={switchToLogin}>Giriş Yap</button></>
            )}
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
