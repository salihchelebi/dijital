import { useState } from 'react';
import { useLocation } from 'wouter';
import { Mail, Lock, Eye, EyeOff, ShieldAlert } from 'lucide-react';
import { toast } from 'sonner';

const DEMO_EMAIL = 'admin@dpazaryeri.com';
const DEMO_PASS = 'admin123';

export default function AdminLogin() {
  const [, setLocation] = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      if (email === DEMO_EMAIL && password === DEMO_PASS) {
        localStorage.setItem('role', 'admin');
        toast.success('Yönetim paneline hoş geldiniz.');
        setLocation('/admin');
      } else {
        toast.error('E-posta veya şifre hatalı.');
      }
      setLoading(false);
    }, 600);
  };

  return (
    <div className="admin-login-shell">
      <div className="admin-login-card">
        <div className="admin-login-brand">
          <span className="brand-mark" style={{ width: 44, height: 44, fontSize: '0.95rem' }}>DP</span>
          <div>
            <div className="admin-login-brand-name">Dijital Pazaryeri</div>
            <div className="admin-login-brand-sub">Yönetim Paneli</div>
          </div>
        </div>

        <div className="admin-login-notice">
          <ShieldAlert size={15} />
          Bu alan sadece yetkili personel içindir.
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-field">
            <label className="auth-label">E-posta</label>
            <div className="auth-input-wrap">
              <Mail size={16} className="auth-input-icon" />
              <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="admin@dpazaryeri.com" className="auth-input" autoComplete="email" />
            </div>
          </div>

          <div className="auth-field">
            <label className="auth-label">Şifre</label>
            <div className="auth-input-wrap">
              <Lock size={16} className="auth-input-icon" />
              <input type={showPw ? 'text' : 'password'} value={password}
                onChange={e => setPassword(e.target.value)} placeholder="••••••••"
                className="auth-input auth-input-pw" autoComplete="current-password" />
              <button type="button" className="auth-pw-toggle" onClick={() => setShowPw(v => !v)} tabIndex={-1}>
                {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          <button type="submit" disabled={loading} className="auth-submit" style={{ marginTop: '0.25rem' }}>
            {loading ? 'Giriş yapılıyor...' : 'Giriş Yap'}
          </button>
        </form>

        <p className="admin-login-hint">Demo: admin@dpazaryeri.com / admin123</p>
      </div>
    </div>
  );
}
