import { useState } from 'react';
import { Download, Upload, Copy, Check, AlertCircle, X, HelpCircle } from 'lucide-react';
import { PersistedCampState } from '../types/story';

interface SaveTransferModalProps {
  open: boolean;
  onClose: () => void;
  currentState: PersistedCampState;
  onImportState: (newState: PersistedCampState) => void;
}

export function SaveTransferModal({
  open,
  onClose,
  currentState,
  onImportState,
}: SaveTransferModalProps) {
  const [inputText, setInputText] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!open) return null;

  const currentJson = JSON.stringify(currentState, null, 2);

  const handleCopyCurrent = async () => {
    try {
      await navigator.clipboard.writeText(currentJson);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setError('Panoya kopyalanamadı.');
    }
  };

  const handleDownloadJson = () => {
    const blob = new Blob([currentJson], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vdl-1882-kayit-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    setError(null);
    setSuccessMsg(null);
    if (!inputText.trim()) {
      setError('Lütfen yapıştırma alanına JSON kayıt verisini girin.');
      return;
    }

    try {
      const parsed = JSON.parse(inputText.trim());
      if (typeof parsed !== 'object' || !parsed) {
        throw new Error('Geçersiz veri biçimi');
      }

      // Check if it's the raw localStorage string or object
      let targetState = parsed;
      if (typeof parsed === 'string') {
        targetState = JSON.parse(parsed);
      }

      onImportState(targetState);
      setSuccessMsg('Kayıt başarıyla aktarıldı ve tüm bölümler geri yüklendi!');
      setTimeout(() => {
        onClose();
      }, 1500);
    } catch (err) {
      setError('Kayıt verisi çözülemedi. Lütfen geçerli bir JSON yapıştırdığınızdan emin olun.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl border border-[var(--t-border-strong)] bg-[var(--t-bg)] p-6 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-[var(--t-border)] pb-4">
          <div>
            <h2 className="font-display text-lg text-[var(--t-text)]">
              İlerleme ve Bölüm Aktarımı
            </h2>
            <p className="text-xs text-[var(--t-muted)] mt-0.5">
              Tarayıcı hafızasındaki bölümleri yedekleyin veya eski oturumdaki ilerlemenizi yükleyin.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-[var(--t-muted)] hover:text-[var(--t-text)] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Eski Oturumdan Nasıl Alınır Kutusu */}
        <div className="border border-[var(--t-border)] bg-[var(--t-surface)]/60 p-4 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--t-highlight)]">
            <HelpCircle className="h-4 w-4" />
            <span>Eski AI Studio Projesindeki Bölümlerini Nasıl Alırsın?</span>
          </div>
          <p className="text-xs text-[var(--t-text-soft)] leading-relaxed">
            Hikaye bölümleri tarayıcının yerel belleğinde (localStorage) saklanır. Eski projendeki sekmeyi açıp:
          </p>
          <ol className="text-xs text-[var(--t-text-soft)] list-decimal list-inside space-y-1.5 font-mono">
            <li>Klavyeden <kbd className="px-1.5 py-0.5 bg-black/40 border border-[var(--t-border)] rounded text-[var(--t-text)]">F12</kbd> (veya Sağ Tık → İncele) açın.</li>
            <li><strong className="text-[var(--t-text)]">Console (Konsol)</strong> sekmesine tıklayın.</li>
            <li>Şu komutu yapıştırıp Enter'a basın:
              <div className="mt-1 p-2 bg-black/70 border border-[var(--t-border)] text-[var(--t-accent-text)] rounded select-all font-mono text-[11px]">
                copy(localStorage.getItem('vdl-1882-camp-state-v4'))
              </div>
            </li>
            <li>Kopyalanan metni aşağıdaki kutucuğa yapıştırıp <strong>"Bölümleri Geri Yükle"</strong> butonuna basın.</li>
          </ol>
        </div>

        {/* İçe Aktarma Alanı */}
        <div className="space-y-3">
          <label className="block text-xs font-mono text-[var(--t-text)]">
            Kayıt Verisini (JSON) Buraya Yapıştırın:
          </label>
          <textarea
            rows={5}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder='{"assignments": ..., "generatedScenes": [...]}'
            className="w-full bg-[var(--t-surface)] border border-[var(--t-border)] p-3 font-mono text-xs text-[var(--t-text)] focus:border-[var(--t-highlight)] focus:outline-none resize-none"
          />

          {error && (
            <div className="flex items-center gap-2 text-xs text-red-400 bg-red-950/30 p-2.5 border border-red-800">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {successMsg && (
            <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-950/30 p-2.5 border border-emerald-800">
              <Check className="h-4 w-4 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={handleImport}
              className="inline-flex items-center gap-2 bg-[var(--t-accent)] text-[var(--t-accent-text)] hover:bg-[var(--t-accent-hover)] px-4 py-2 text-xs font-medium cursor-pointer transition-colors"
            >
              <Upload className="h-3.5 w-3.5" />
              Bölümleri Geri Yükle
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyCurrent}
                className="inline-flex items-center gap-1.5 border border-[var(--t-border)] px-3 py-1.5 text-xs text-[var(--t-text)] hover:border-[var(--t-muted)] cursor-pointer"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Kopyalandı' : 'Mevcut Durumu Kopyala'}
              </button>
              <button
                type="button"
                onClick={handleDownloadJson}
                className="inline-flex items-center gap-1.5 border border-[var(--t-border)] px-3 py-1.5 text-xs text-[var(--t-text)] hover:border-[var(--t-muted)] cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                JSON İndir
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
