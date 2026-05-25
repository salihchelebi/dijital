import { Link } from 'wouter';
import { Headphones, ShieldCheck, Zap } from 'lucide-react';

const footerColumns = [
  {
    title: 'Alışveriş',
    links: ['Kategoriler', 'İlan Pazarı', 'Günün Fırsatları', 'Anında Teslimat'],
  },
  {
    title: 'Hesabım',
    links: ['Siparişlerim', 'Cüzdanım', 'Favorilerim', 'Satıcı Ol'],
  },
  {
    title: 'Destek',
    links: ['Yardım Merkezi', 'Sık Sorulan Sorular', 'İletişim', 'Canlı Destek'],
  },
  {
    title: 'Kurumsal',
    links: ['Hakkımızda', 'Güvenlik', 'Kullanım Şartları', 'Gizlilik Politikası'],
  },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link href="/" className="brand-link footer-brand-link" aria-label="DP Dijital Pazaryeri ana sayfa">
            <span className="brand-mark">DP</span>
            <span className="brand-text">Dijital Pazaryeri</span>
          </Link>
          <p>
            Dijital ürünleri güvenle satın al, anında teslim al. 7/24 destek ve
            sade alışveriş deneyimi.
          </p>
          <div className="social-row" aria-label="Sosyal medya bağlantıları">
            <span>Discord</span>
            <span>Telegram</span>
            <span>X</span>
            <span>Instagram</span>
          </div>
        </div>

        <div className="footer-links-grid">
          {footerColumns.map((column) => (
            <div className="footer-column" key={column.title}>
              <h3>{column.title}</h3>
              {column.links.map((link) => (
                <Link href="#" key={link} className="footer-link">{link}</Link>
              ))}
            </div>
          ))}
        </div>

        <div className="footer-trust">
          <div className="footer-trust-item"><ShieldCheck size={18} /> Güvenli Ödeme</div>
          <div className="footer-trust-item"><Headphones size={18} /> 7/24 Destek</div>
          <div className="footer-trust-item"><Zap size={18} /> Anında Teslimat</div>
          <div className="payment-row">
            <span>VISA</span>
            <span>Mastercard</span>
            <span>troy</span>
            <span>papara</span>
            <span>FAST</span>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        © 2024 DP Dijital Pazaryeri. Tüm hakları saklıdır.
      </div>
    </footer>
  );
}
