import { useState, useRef, useCallback } from 'react';
import * as XLSX from 'xlsx';
import {
  Upload, Download, FileSpreadsheet, CheckCircle, XCircle,
  AlertTriangle, Eye, Loader2, ChevronDown, ChevronUp, X, FileUp, Store,
} from 'lucide-react';

// ─── Types ───────────────────────────────────────────────────────────────────

export interface BulkRow {
  kategori: string;
  alt_kategori: string;
  urun_adi: string;
  kisa_aciklama: string;
  detayli_aciklama: string;
  fiyat: string;
  eski_fiyat: string;
  stok_adedi: string;
  teslimat_tipi: string;
  bolge: string;
  urun_tipi: string;
  otomatik_teslimat: string;
  kod_listesi: string;
  satici_sku: string;
  garanti_suresi: string;
  iade_kosulu: string;
  durum: string;
}

interface RowError {
  rowNo: number;
  urunAdi: string;
  hataAlani: string;
  hataAciklama: string;
  onerilenDuzeltme: string;
}

interface ValidRow extends BulkRow {
  rowNo: number;
}

type UploadStep = 'idle' | 'validating' | 'preview' | 'uploading' | 'done';

const TESLIMAT_TIPIERI = ['otomatik_kod', 'manuel_teslimat', 'oyuncu_id_yukleme', 'satici_onayli_teslimat'];
const BOLGELER = ['TR', 'Global', 'EU', 'NA', 'MENA'];
const URUN_TIPLERI = ['oyun_parasi', 'hediye_karti', 'dijital_lisans', 'oyun_item', 'dijital_hizmet'];
const DURUMLAR = ['taslak', 'yayinda', 'incelemede'];
const GARANTI_SURELERI = ['0 gün', '1 gün', '7 gün', '30 gün'];
const MOCK_KATEGORILER = ['Oyun Para', 'Hediye Kartı', 'Dijital Lisans', 'Oyun İtem', 'Dijital Hizmet', 'Abonelik', 'Yazılım', 'Hesap'];
const BANNED = ['hack', 'cheat', 'aimbot', 'wallhack', 'crack', 'keygen', 'fake hesap', 'takipçi', 'bahis', 'kumar'];
const MAX_ROWS = 500;

const TEMPLATE_SAMPLE: Partial<BulkRow> = {
  kategori: 'Oyun Para',
  alt_kategori: 'Steam',
  urun_adi: 'Steam Cüzdan Kodu 50 TL',
  kisa_aciklama: 'Steam bakiye yükleme kodu.',
  detayli_aciklama: 'Türkiye bölgesi için geçerli Steam cüzdan kodu.',
  fiyat: '55',
  eski_fiyat: '60',
  stok_adedi: '100',
  teslimat_tipi: 'otomatik_kod',
  bolge: 'TR',
  urun_tipi: 'hediye_karti',
  otomatik_teslimat: 'Evet',
  kod_listesi: 'ABC123,DEF456',
  satici_sku: 'STM-50-TR',
  garanti_suresi: '7 gün',
  iade_kosulu: '7 gün içinde iade',
  durum: 'taslak',
};

// ─── Validation ───────────────────────────────────────────────────────────────

function validateRows(rows: Partial<BulkRow>[], isAdmin: boolean): { valid: ValidRow[]; errors: RowError[] } {
  const valid: ValidRow[] = [];
  const errors: RowError[] = [];
  const seenSkus = new Set<string>();

  rows.forEach((row, idx) => {
    const rowNo = idx + 2;
    const urunAdi = row.urun_adi?.trim() ?? '';
    const pushErr = (hataAlani: string, hataAciklama: string, onerilenDuzeltme: string) =>
      errors.push({ rowNo, urunAdi: urunAdi || '(boş)', hataAlani, hataAciklama, onerilenDuzeltme });

    if (!urunAdi)          pushErr('urun_adi', 'Ürün adı zorunludur.', 'Ürün adını doldurun.');
    else if (urunAdi.length < 5) pushErr('urun_adi', 'Ürün adı çok kısa (min. 5 karakter).', 'Daha açıklayıcı bir isim girin.');

    const fiyat = parseFloat((row.fiyat ?? '').replace(',', '.'));
    if (!row.fiyat || isNaN(fiyat) || fiyat <= 0)
      pushErr('fiyat', 'Fiyat alanı geçerli bir sayı olmalıdır.', '49.99 gibi sayı girin.');

    const stok = parseInt(row.stok_adedi ?? '');
    if (!row.stok_adedi || isNaN(stok) || stok < 0)
      pushErr('stok_adedi', 'Stok adedi sayı olmalıdır.', '100 gibi tam sayı girin.');

    if (!row.kategori?.trim())
      pushErr('kategori', 'Kategori alanı zorunludur.', 'Geçerli bir kategori girin.');
    else if (!MOCK_KATEGORILER.includes(row.kategori.trim()))
      pushErr('kategori', `"${row.kategori}" sisteme tanımlı bir kategori değil.`, `Şu kategorilerden birini seçin: ${MOCK_KATEGORILER.join(', ')}.`);

    if (!row.teslimat_tipi || !TESLIMAT_TIPIERI.includes(row.teslimat_tipi))
      pushErr('teslimat_tipi', 'Teslimat tipi geçersiz.', `Geçerli değerler: ${TESLIMAT_TIPIERI.join(', ')}`);

    if (!row.bolge || !BOLGELER.includes(row.bolge))
      pushErr('bolge', 'Bölge geçersiz.', `Geçerli değerler: ${BOLGELER.join(', ')}`);

    if (!row.urun_tipi || !URUN_TIPLERI.includes(row.urun_tipi))
      pushErr('urun_tipi', 'Ürün tipi geçersiz.', `Geçerli değerler: ${URUN_TIPLERI.join(', ')}`);

    if (!row.durum || !DURUMLAR.includes(row.durum))
      pushErr('durum', 'Durum geçersiz.', `Geçerli değerler: ${DURUMLAR.join(', ')}`);

    if (row.otomatik_teslimat === 'Evet' && !row.kod_listesi?.trim())
      pushErr('kod_listesi', 'Otomatik teslimat seçildiyse kod listesi zorunludur.', 'KOD1,KOD2 formatında girin.');

    if (row.satici_sku?.trim() && seenSkus.has(row.satici_sku.trim()))
      pushErr('satici_sku', `SKU "${row.satici_sku}" daha önce kullanılmış.`, 'Benzersiz bir SKU kullanın.');
    else if (row.satici_sku?.trim()) seenSkus.add(row.satici_sku.trim());

    const combined = `${urunAdi} ${row.kisa_aciklama ?? ''} ${row.detayli_aciklama ?? ''}`.toLowerCase();
    const foundBanned = BANNED.find(w => combined.includes(w));
    if (foundBanned)
      pushErr('urun_adi / aciklama', `"${foundBanned}" yasaklı kelime içeriyor.`, 'İfadeyi kaldırın veya değiştirin.');

    if (!isAdmin && row.durum === 'yayinda')
      pushErr('durum', 'Satıcılar ürünü doğrudan yayına alamaz.', '"taslak" veya "incelemede" seçin.');

    const hasErr = errors.some(e => e.rowNo === rowNo);
    if (!hasErr) valid.push({ ...(row as BulkRow), rowNo });
  });

  return { valid, errors };
}

// ─── Template Generator ───────────────────────────────────────────────────────

function downloadTemplate() {
  const headers: (keyof BulkRow)[] = [
    'kategori','alt_kategori','urun_adi','kisa_aciklama','detayli_aciklama',
    'fiyat','eski_fiyat','stok_adedi','teslimat_tipi','bolge','urun_tipi',
    'otomatik_teslimat','kod_listesi','satici_sku','garanti_suresi','iade_kosulu','durum',
  ];

  const instructions = [
    ['KOLON', 'AÇIKLAMA', 'ZORUNLU', 'GEÇERLİ DEĞERLER'],
    ['kategori', 'Admin tarafından oluşturulmuş ana kategori', 'Evet', MOCK_KATEGORILER.join(' | ')],
    ['alt_kategori', 'Varsa alt kategori adı', 'Hayır', 'Serbest metin'],
    ['urun_adi', 'Ürünün görünen adı (min 5 karakter)', 'Evet', 'Serbest metin'],
    ['kisa_aciklama', 'Kart üzerinde görünen kısa açıklama', 'Hayır', 'Serbest metin'],
    ['detayli_aciklama', 'Ürün detay sayfası açıklaması', 'Hayır', 'Serbest metin'],
    ['fiyat', 'Satış fiyatı (sadece sayı)', 'Evet', '49.99'],
    ['eski_fiyat', 'İndirim için eski fiyat', 'Hayır', '59.99'],
    ['stok_adedi', 'Stok miktarı (tam sayı)', 'Evet', '100'],
    ['teslimat_tipi', 'Teslimat yöntemi', 'Evet', TESLIMAT_TIPIERI.join(' | ')],
    ['bolge', 'Ürün bölgesi', 'Evet', BOLGELER.join(' | ')],
    ['urun_tipi', 'Ürün kategorisi tipi', 'Evet', URUN_TIPLERI.join(' | ')],
    ['otomatik_teslimat', 'Otomatik teslimat var mı?', 'Evet', 'Evet | Hayır'],
    ['kod_listesi', 'Otomatik teslimat kodları (virgülle ayrılmış)', 'Evet (otomatik için)', 'KOD1,KOD2,KOD3'],
    ['satici_sku', 'Satıcının kendi stok kodu', 'Hayır', 'Serbest metin'],
    ['garanti_suresi', 'Garanti süresi', 'Hayır', GARANTI_SURELERI.join(' | ')],
    ['iade_kosulu', 'İade açıklaması', 'Hayır', '7 gün içinde iade'],
    ['durum', 'İlan durumu', 'Evet', DURUMLAR.join(' | ')],
  ];

  const wb = XLSX.utils.book_new();

  const wsData: unknown[][] = [headers, Object.values(TEMPLATE_SAMPLE)];
  const ws = XLSX.utils.aoa_to_sheet(wsData);
  ws['!cols'] = headers.map(() => ({ wch: 22 }));
  XLSX.utils.book_append_sheet(wb, ws, 'Ürünler');

  const wsInfo = XLSX.utils.aoa_to_sheet(instructions);
  wsInfo['!cols'] = [{ wch: 22 }, { wch: 40 }, { wch: 12 }, { wch: 60 }];
  XLSX.utils.book_append_sheet(wb, wsInfo, 'Kolon Açıklamaları');

  XLSX.writeFile(wb, 'urun-yukleme-sablonu.xlsx');
}

// ─── Component ────────────────────────────────────────────────────────────────

interface Props {
  isAdmin?: boolean;
  storeName?: string;
}

export default function BulkUploadSection({ isAdmin = false, storeName }: Props) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState<UploadStep>('idle');
  const [fileName, setFileName] = useState('');
  const [totalRows, setTotalRows] = useState(0);
  const [validRows, setValidRows] = useState<ValidRow[]>([]);
  const [errorRows, setErrorRows] = useState<RowError[]>([]);
  const [showErrors, setShowErrors] = useState(true);
  const [showPreview, setShowPreview] = useState(true);
  const [uploadDone, setUploadDone] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [selectedSeller, setSelectedSeller] = useState('');
  const MOCK_SELLERS = ['GameVault TR', 'SteamPro', 'DigitalHub', 'ValoPrime', 'CodeMarket'];

  const processFile = useCallback((file: File) => {
    if (!file.name.endsWith('.xlsx')) {
      alert('Sadece .xlsx formatındaki dosyalar kabul edilmektedir.');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      alert('Dosya boyutu en fazla 10 MB olabilir.');
      return;
    }
    setFileName(file.name);
    setStep('validating');
    setUploadDone(false);

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const wb = XLSX.read(data, { type: 'array' });
        const ws = wb.Sheets[wb.SheetNames[0]];
        const rows = XLSX.utils.sheet_to_json<Partial<BulkRow>>(ws, { defval: '' });

        if (rows.length > MAX_ROWS) {
          alert(`Tek seferde en fazla ${MAX_ROWS} ürün yükleyebilirsiniz. Lütfen dosyanızı bölerek tekrar yükleyin.`);
          setStep('idle');
          return;
        }

        setTotalRows(rows.length);
        const result = validateRows(rows, isAdmin);
        setValidRows(result.valid);
        setErrorRows(result.errors);
        setStep('preview');
      } catch {
        alert('Dosya okunamadı. Lütfen geçerli bir .xlsx dosyası yükleyin.');
        setStep('idle');
      }
    };
    reader.readAsArrayBuffer(file);
  }, [isAdmin]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  };

  const handleUpload = () => {
    if (isAdmin && !selectedSeller) {
      alert('Lütfen ürünlerin atanacağı satıcıyı seçin.');
      return;
    }
    setStep('uploading');
    setTimeout(() => {
      setStep('done');
      setUploadDone(true);
    }, 1800);
  };

  const reset = () => {
    setStep('idle');
    setFileName('');
    setTotalRows(0);
    setValidRows([]);
    setErrorRows([]);
    setUploadDone(false);
    setSelectedSeller('');
  };

  return (
    <div className="admin-section">
      <div className="admin-section-header">
        <h2 className="admin-section-title">
          <FileSpreadsheet size={20} style={{ display: 'inline', marginRight: 8, verticalAlign: 'middle', color: 'hsl(var(--accent))' }} />
          Toplu Ürün Yükle
        </h2>
        <div className="admin-section-actions">
          <button className="admin-btn-outline" onClick={downloadTemplate}>
            <Download size={14} /> Excel Şablonu İndir
          </button>
        </div>
      </div>

      {/* Info banner */}
      <div className="bulk-info-banner">
        <AlertTriangle size={15} />
        <span>
          Tek seferde en fazla <strong>500 ürün</strong> yüklenebilir.
          {!isAdmin && storeName && <> Ürünler <strong>{storeName}</strong> mağazanıza eklenecektir.</>}
          {!isAdmin && <> Yeni kategori oluşturamazsınız; sadece mevcut kategoriler kullanılabilir.</>}
        </span>
      </div>

      {/* Upload area */}
      {step === 'idle' && (
        <div
          className={`bulk-dropzone${dragOver ? ' bulk-dropzone-over' : ''}`}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          onClick={() => fileRef.current?.click()}
        >
          <FileUp size={36} className="bulk-dropzone-icon" />
          <p className="bulk-dropzone-title">Excel dosyasını buraya sürükleyin veya tıklayın</p>
          <p className="bulk-dropzone-sub">Sadece .xlsx · Maks. 500 satır · Maks. 10 MB</p>
          <button className="admin-btn-primary" onClick={(e) => { e.stopPropagation(); fileRef.current?.click(); }}>
            <Upload size={14} /> Dosya Seç
          </button>
          <input ref={fileRef} type="file" accept=".xlsx" style={{ display: 'none' }} onChange={handleFileChange} />
        </div>
      )}

      {/* Validating */}
      {step === 'validating' && (
        <div className="bulk-loading">
          <Loader2 size={32} className="bulk-spin" />
          <p>"{fileName}" dosyası kontrol ediliyor…</p>
        </div>
      )}

      {/* Uploading */}
      {step === 'uploading' && (
        <div className="bulk-loading">
          <Loader2 size={32} className="bulk-spin" />
          <p>{validRows.length} ürün sisteme yükleniyor…</p>
        </div>
      )}

      {/* Done */}
      {step === 'done' && uploadDone && (
        <div className="bulk-done">
          <CheckCircle size={44} className="bulk-done-icon" />
          <h3 className="bulk-done-title">{validRows.length} ürün başarıyla yüklendi!</h3>
          {errorRows.length > 0 && (
            <p className="bulk-done-sub">{errorRows.length} hatalı satır atlandı.</p>
          )}
          <button className="admin-btn-primary" onClick={reset}>Yeni Yükleme Yap</button>
        </div>
      )}

      {/* Preview / Errors */}
      {(step === 'preview') && (
        <div className="bulk-results">
          {/* Summary bar */}
          <div className="bulk-summary">
            <div className="bulk-summary-item bulk-summary-total">
              <FileSpreadsheet size={15} />
              <span>Toplam {totalRows} satır</span>
            </div>
            <div className="bulk-summary-item bulk-summary-ok">
              <CheckCircle size={15} />
              <span>{validRows.length} geçerli</span>
            </div>
            {errorRows.length > 0 && (
              <div className="bulk-summary-item bulk-summary-err">
                <XCircle size={15} />
                <span>{errorRows.length} hatalı</span>
              </div>
            )}
            <button className="admin-btn-ghost" onClick={reset} style={{ marginLeft: 'auto' }}>
              <X size={13} style={{ marginRight: 4 }} /> Temizle
            </button>
          </div>

          {/* Errors */}
          {errorRows.length > 0 && (
            <div className="bulk-errors-section">
              <button
                className="bulk-collapse-btn"
                onClick={() => setShowErrors(v => !v)}
              >
                <XCircle size={16} style={{ color: '#ef4444' }} />
                <span>{errorRows.length} Hatalı Satır</span>
                {showErrors ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              </button>
              {showErrors && (
                <div className="admin-card" style={{ marginTop: '0.5rem', padding: 0, overflow: 'hidden' }}>
                  <div style={{ overflowX: 'auto' }}>
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>Satır No</th>
                          <th>Ürün Adı</th>
                          <th>Hata Alanı</th>
                          <th>Hata Açıklaması</th>
                          <th>Önerilen Düzeltme</th>
                        </tr>
                      </thead>
                      <tbody>
                        {errorRows.map((e, i) => (
                          <tr key={i}>
                            <td><span className="mono" style={{ color: '#ef4444' }}>#{e.rowNo}</span></td>
                            <td style={{ maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{e.urunAdi}</td>
                            <td><code style={{ fontSize: '0.75rem', background: 'hsl(var(--muted))', padding: '0.1rem 0.35rem', borderRadius: '0.3rem' }}>{e.hataAlani}</code></td>
                            <td style={{ color: '#ef4444', fontSize: '0.8rem' }}>{e.hataAciklama}</td>
                            <td style={{ color: 'hsl(var(--muted-foreground))', fontSize: '0.78rem' }}>{e.onerilenDuzeltme}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Valid preview */}
          {validRows.length > 0 && (
            <div className="bulk-preview-section" style={{ marginTop: errorRows.length > 0 ? '1.25rem' : 0 }}>
              <button
                className="bulk-collapse-btn"
                onClick={() => setShowPreview(v => !v)}
              >
                <Eye size={16} style={{ color: 'hsl(var(--accent))' }} />
                <span>{validRows.length} Geçerli Ürün Önizleme</span>
                {showPreview ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              </button>
              {showPreview && (
                <div className="admin-card" style={{ marginTop: '0.5rem', padding: 0, overflow: 'hidden' }}>
                  <div style={{ overflowX: 'auto' }}>
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>#</th>
                          <th>Ürün Adı</th>
                          <th>Kategori</th>
                          <th>Fiyat</th>
                          <th>Stok</th>
                          <th>Teslimat</th>
                          <th>Bölge</th>
                          <th>Durum</th>
                        </tr>
                      </thead>
                      <tbody>
                        {validRows.slice(0, 20).map((r, i) => (
                          <tr key={i}>
                            <td className="mono text-muted">{r.rowNo}</td>
                            <td style={{ maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontWeight: 500 }}>{r.urun_adi}</td>
                            <td>{r.kategori}</td>
                            <td className="mono">₺{r.fiyat}</td>
                            <td className="mono">{r.stok_adedi}</td>
                            <td><span style={{ fontSize: '0.72rem' }}>{r.teslimat_tipi}</span></td>
                            <td>{r.bolge}</td>
                            <td>
                              <span className={`status-badge ${r.durum === 'yayinda' ? 'status-green' : r.durum === 'incelemede' ? 'status-yellow' : 'status-blue'}`}>
                                {r.durum}
                              </span>
                            </td>
                          </tr>
                        ))}
                        {validRows.length > 20 && (
                          <tr>
                            <td colSpan={8} style={{ textAlign: 'center', color: 'hsl(var(--muted-foreground))', padding: '0.75rem', fontSize: '0.8rem' }}>
                              +{validRows.length - 20} daha…
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Admin seller assignment */}
              {isAdmin && (
                <div className="bulk-seller-assign">
                  <label className="bulk-seller-label">
                    <Store size={15} />
                    Ürünleri hangi satıcıya atayacaksınız?
                  </label>
                  <select
                    className="bulk-seller-select"
                    value={selectedSeller}
                    onChange={e => setSelectedSeller(e.target.value)}
                  >
                    <option value="">-- Satıcı seçin --</option>
                    {MOCK_SELLERS.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              )}

              {/* Upload button */}
              {errorRows.length > 0 && (
                <div className="bulk-warn-bar">
                  <AlertTriangle size={14} />
                  <span>{errorRows.length} hatalı satır atlanacak, {validRows.length} geçerli ürün yüklenecek. Devam etmek istiyor musunuz?</span>
                </div>
              )}

              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem', flexWrap: 'wrap' }}>
                <button className="admin-btn-primary" onClick={handleUpload}>
                  <Upload size={14} />
                  {validRows.length} Ürünü Yükle
                </button>
                <button className="admin-btn-outline" onClick={reset}>
                  İptal
                </button>
              </div>
            </div>
          )}

          {validRows.length === 0 && errorRows.length > 0 && (
            <div style={{ marginTop: '1.25rem', display: 'flex', gap: '0.75rem' }}>
              <button className="admin-btn-outline" onClick={reset}>Yeni Dosya Seç</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

