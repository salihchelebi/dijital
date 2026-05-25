import { useState, useEffect } from 'react';
import { useLocation, useSearch } from 'wouter';
import { Mail, RefreshCw, CheckCircle2 } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';

export default function VerifyEmail() {
  const [, setLocation] = useLocation();
  const search = useSearch();
  const params = new URLSearchParams(search);
  const emailFromUrl = decodeURIComponent(params.get('email') || '');

  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(900);

  const verifyEmailMutation = trpc.auth.verifyEmail.useMutation();

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) { clearInterval(timer); return 0; }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleVerify = async () => {
    if (code.length !== 6) {
      toast.error('Lütfen 6 haneli kodu girin');
      return;
    }
    setLoading(true);
    try {
      const result = await verifyEmailMutation.mutateAsync({ code });
      if (result.success) {
        toast.success('E-posta doğrulandı!');
        setLocation('/select-role');
      } else {
        toast.error(result.message || 'Geçersiz kod. Tekrar deneyin.');
      }
    } catch {
      toast.error('Doğrulama sırasında hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="site-shell">
      <Header />
      <main className="auth-page">
        <div className="auth-card">
          <div className="auth-icon-wrap auth-icon-blue">
            <Mail size={28} />
          </div>

          <h1 className="auth-title">E-posta Doğrulama</h1>
          <p className="auth-subtitle">
            Aşağıdaki adrese 6 haneli doğrulama kodu gönderdik:
          </p>

          <div className="auth-email-badge">
            <CheckCircle2 size={16} />
            <span>{emailFromUrl || '—'}</span>
          </div>

          <div className="auth-field">
            <label className="auth-label">Doğrulama Kodu</label>
            <input
              type="text"
              inputMode="numeric"
              placeholder="000000"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
              maxLength={6}
              className="auth-input auth-input-otp"
              autoFocus
            />
          </div>

          <div className="auth-timer">
            {timeLeft > 0 ? (
              <span>Kodun geçerlilik süresi: <strong>{minutes}:{seconds.toString().padStart(2, '0')}</strong></span>
            ) : (
              <span className="auth-timer-expired">Kod süresi doldu. Yeni kod isteyin.</span>
            )}
          </div>

          <button
            type="button"
            onClick={handleVerify}
            disabled={loading || code.length !== 6 || timeLeft === 0}
            className="auth-submit"
          >
            {loading ? 'Doğrulanıyor...' : 'Doğrula'}
          </button>

          <div className="auth-resend">
            <span>Kod gelmedi mi?</span>
            <button
              type="button"
              disabled={loading || timeLeft > 840}
              className="auth-resend-btn"
            >
              <RefreshCw size={14} />
              Yeniden Gönder
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
