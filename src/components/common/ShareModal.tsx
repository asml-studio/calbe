import React, { useEffect, useState } from 'react';
import { Share2, X, Copy, Check } from 'lucide-react';
import { LanguageCode } from '../../i18n/languages';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  url: string;
  language?: LanguageCode;
  onCopied?: () => void;
}

const SHARE_MODAL_LABELS: Record<
  LanguageCode,
  {
    sharePrefix: string;
    choosePlatform: string;
    copied: string;
    copyAria: string;
    closeAria: string;
  }
> = {
  vi: {
    sharePrefix: 'Chia sẻ',
    choosePlatform: 'Chọn nền tảng để chia sẻ:',
    copied: 'Đã sao chép liên kết!',
    copyAria: 'Sao chép nội dung chia sẻ',
    closeAria: 'Đóng hộp thoại chia sẻ',
  },
  en: {
    sharePrefix: 'Share',
    choosePlatform: 'Choose a platform to share:',
    copied: 'Copied to clipboard!',
    copyAria: 'Copy share link and text',
    closeAria: 'Close share modal',
  },
  zh: {
    sharePrefix: '分享',
    choosePlatform: '选择要分享的平台：',
    copied: '已复制到剪贴板！',
    copyAria: '复制分享链接',
    closeAria: '关闭分享弹窗',
  },
  ja: {
    sharePrefix: '共有',
    choosePlatform: '共有するプラットフォームを選択:',
    copied: 'コピーしました！',
    copyAria: '共有リンクをコピー',
    closeAria: '共有モーダルを閉じる',
  },
  ko: {
    sharePrefix: '공유',
    choosePlatform: '공유할 플랫폼을 선택하세요:',
    copied: '클립보드에 복사되었습니다!',
    copyAria: '공유 링크 복사',
    closeAria: '공유 창 닫기',
  },
  es: {
    sharePrefix: 'Compartir',
    choosePlatform: 'Elige una plataforma para compartir:',
    copied: '¡Copiado al portapapeles!',
    copyAria: 'Copiar enlace para compartir',
    closeAria: 'Cerrar ventana de compartir',
  },
  fr: {
    sharePrefix: 'Partager',
    choosePlatform: 'Choisissez une plateforme pour partager :',
    copied: 'Copié dans le presse-papiers !',
    copyAria: 'Copier le lien de partage',
    closeAria: 'Fermer la fenêtre de partage',
  },
  de: {
    sharePrefix: 'Teilen',
    choosePlatform: 'Plattform zum Teilen wählen:',
    copied: 'In die Zwischenablage kopiert!',
    copyAria: 'Link zum Teilen kopieren',
    closeAria: 'Teilen-Dialog schließen',
  },
  pt: {
    sharePrefix: 'Compartilhar',
    choosePlatform: 'Escolha uma plataforma para compartilhar:',
    copied: 'Copiado para a área de transferência!',
    copyAria: 'Copiar link de compartilhamento',
    closeAria: 'Fechar janela de compartilhamento',
  },
  ru: {
    sharePrefix: 'Поделиться',
    choosePlatform: 'Выберите платформу для отправки:',
    copied: 'Скопировано в буфер обмена!',
    copyAria: 'Копировать ссылку',
    closeAria: 'Закрыть окно',
  },
  id: {
    sharePrefix: 'Bagikan',
    choosePlatform: 'Pilih platform untuk dibagikan:',
    copied: 'Disalin ke papan klip!',
    copyAria: 'Salin tautan berbagi',
    closeAria: 'Tutup dialog berbagi',
  },
  th: {
    sharePrefix: 'แชร์',
    choosePlatform: 'เลือกแพลตฟอร์มที่ต้องการแชร์:',
    copied: 'คัดลอกแล้ว!',
    copyAria: 'คัดลอกลิงก์แชร์',
    closeAria: 'ปิดหน้าต่างแชร์',
  },
  hi: {
    sharePrefix: 'साझा करें',
    choosePlatform: 'साझा करने के लिए प्लेटफ़ॉर्म चुनें:',
    copied: 'क्लिपबोर्ड पर कॉपी किया गया!',
    copyAria: 'लिंक कॉपी करें',
    closeAria: 'बंद करें',
  },
  ar: {
    sharePrefix: 'مشاركة',
    choosePlatform: 'اختر منصة للمشاركة:',
    copied: 'تم النسخ إلى الحافظة!',
    copyAria: 'نسخ رابط المشاركة',
    closeAria: 'إغلاق نافذة المشاركة',
  },
  it: {
    sharePrefix: 'Condividi',
    choosePlatform: 'Scegli una piattaforma su cui condividere:',
    copied: 'Copiato negli appunti!',
    copyAria: 'Copia link di condivisione',
    closeAria: 'Chiudi finestra di condivisione',
  },
  nl: {
    sharePrefix: 'Delen',
    choosePlatform: 'Kies een platform om te delen:',
    copied: 'Gekopieerd naar klembord!',
    copyAria: 'Deellink kopiëren',
    closeAria: 'Deelvenster sluiten',
  },
  tr: {
    sharePrefix: 'Paylaş',
    choosePlatform: 'Paylaşmak için bir platform seçin:',
    copied: 'Panoya kopyalandı!',
    copyAria: 'Paylaşım bağlantısını kopyala',
    closeAria: 'Paylaşım penceresini kapat',
  },
  pl: {
    sharePrefix: 'Udostępnij',
    choosePlatform: 'Wybierz platformę do udostępnienia:',
    copied: 'Skopiowano do schowka!',
    copyAria: 'Kopiuj link udostępniania',
    closeAria: 'Zamknij okno udostępniania',
  },
  ms: {
    sharePrefix: 'Kongsi',
    choosePlatform: 'Pilih platform untuk dikongsi:',
    copied: 'Disalin ke papan klip!',
    copyAria: 'Salin pautan kongsi',
    closeAria: 'Tutup tetingkap kongsi',
  },
  sv: {
    sharePrefix: 'Dela',
    choosePlatform: 'Välj en plattform att dela på:',
    copied: 'Kopierad till urklipp!',
    copyAria: 'Kopiera delningslänk',
    closeAria: 'Stäng delningsfönster',
  },
};

export const ShareModal: React.FC<ShareModalProps> = ({
  isOpen,
  onClose,
  title,
  description,
  url,
  language = 'en',
  onCopied,
}) => {
  const [copied, setCopied] = useState(false);

  const labels = SHARE_MODAL_LABELS[language] || SHARE_MODAL_LABELS.en;

  useEffect(() => {
    if (!isOpen) return;
    setCopied(false);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const shareSummary = description ? `${title} — ${description}` : title;
  const fullCopyPayload = `${shareSummary}\n${url}`;

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(fullCopyPayload);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = fullCopyPayload;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      onCopied?.();
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const encodedText = encodeURIComponent(shareSummary);
  const encodedFull = encodeURIComponent(`${shareSummary} ${url}`);

  const platforms = [
    {
      id: 'facebook',
      name: 'Facebook',
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedText}`,
      icon: (
        <span className="w-8 h-8 rounded-full bg-[#1877F2] flex items-center justify-center shrink-0">
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white" aria-hidden="true">
            <path d="M13.5 21v-8.2h2.7l.4-3.2h-3.1V7.6c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.4v3.2h2.7V21h3.4z" />
          </svg>
        </span>
      ),
    },
    {
      id: 'reddit',
      name: 'Reddit',
      href: `https://www.reddit.com/submit?url=${encodedUrl}&title=${encodedTitle}`,
      icon: (
        <span className="w-8 h-8 rounded-full bg-[#FF4500] flex items-center justify-center shrink-0">
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white" aria-hidden="true">
            <path d="M14.2 3.5l-.8 3.7c1.9.1 3.6.7 4.9 1.6a1.7 1.7 0 0 1 2.4 2.4c.1.4.2.9.2 1.4 0 3.4-4 6.2-8.9 6.2s-8.9-2.8-8.9-6.2c0-.5.1-1 .2-1.4a1.7 1.7 0 0 1 2.4-2.4c1.3-.9 3-1.5 4.9-1.6l1-4.5a.5.5 0 0 1 .6-.4l2.9.6a1.3 1.3 0 1 1-.3 1.1l-2.3-.5-.3 1zM9.2 11.4a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6zm5.6 0a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6zm-5.4 4.1c-.2-.2-.5-.2-.7 0-.2.2-.2.5 0 .7.8.8 2 1.2 3.3 1.2s2.5-.4 3.3-1.2c.2-.2.2-.5 0-.7-.2-.2-.5-.2-.7 0-.6.6-1.5.9-2.6.9s-2-.3-2.6-.9z" />
          </svg>
        </span>
      ),
    },
    {
      id: 'x',
      name: 'X (Twitter)',
      href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedText}`,
      icon: (
        <span className="w-8 h-8 rounded-lg bg-black flex items-center justify-center shrink-0">
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white" aria-hidden="true">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        </span>
      ),
    },
    {
      id: 'telegram',
      name: 'Telegram',
      href: `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`,
      icon: (
        <span className="w-8 h-8 rounded-full bg-[#229ED9] flex items-center justify-center shrink-0">
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white -translate-x-0.5" aria-hidden="true">
            <path d="M20.665 3.717l-17.73 6.837c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42 10.532-6.645c.498-.303.953-.14.579.192l-8.533 7.701-.314 4.692c.46 0 .663-.211.921-.46l2.211-2.15 4.599 3.397c.848.467 1.457.227 1.668-.785l3.019-14.228c.309-1.239-.473-1.8-1.282-1.434z" />
          </svg>
        </span>
      ),
    },
    {
      id: 'gmail',
      name: 'Gmail',
      href: `https://mail.google.com/mail/?view=cm&fs=1&su=${encodedTitle}&body=${encodeURIComponent(`${shareSummary}\n\n${url}`)}`,
      icon: (
        <span className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0">
          <svg viewBox="0 0 24 24" className="w-4.5 h-4.5" aria-hidden="true">
            <path fill="#4285F4" d="M3 7.5v9c0 .83.67 1.5 1.5 1.5H6v-7.1l6 4.5 6-4.5V18h1.5c.83 0 1.5-.67 1.5-1.5v-9c0-1.1-.9-2-2-2h-.5L12 10.4 5.5 5.5H5c-1.1 0-2 .9-2 2z" />
            <path fill="#34A853" d="M18 18h1.5c.83 0 1.5-.67 1.5-1.5V10.9L18 13.15V18z" />
            <path fill="#FBBC05" d="M3 10.9v5.6c0 .83.67 1.5 1.5 1.5H6v-4.85L3 10.9z" />
            <path fill="#EA4335" d="M18 10.9l3-2.25v-1.15c0-1.1-.9-2-2-2h-.5L12 10.4 5.5 5.5H5c-1.1 0-2 .9-2 2v1.15L6 10.9l6 4.5 6-4.5z" />
          </svg>
        </span>
      ),
    },
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      href: `https://api.whatsapp.com/send?text=${encodedFull}`,
      icon: (
        <span className="w-8 h-8 rounded-full bg-[#25D366] flex items-center justify-center shrink-0">
          <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 fill-white" aria-hidden="true">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.01c-.24.68-1.42 1.3-1.95 1.38-.49.07-1.12.1-1.81-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.14-.19-1.18-1.57-1.18-3s.75-2.13 1.01-2.42c.27-.29.58-.36.78-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.15.12.32.02.51-.1.19-.15.32-.29.49-.14.17-.3.38-.43.51-.14.15-.29.31-.12.6.17.29.75 1.24 1.61 2.01 1.11.99 2.04 1.3 2.33 1.44.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.19-.29.39-.24.66-.14.27.1 1.7.8 1.99.94.29.15.48.22.55.34.07.12.07.7-.17 1.38z" />
          </svg>
        </span>
      ),
    },
  ];

  return (
    <div
      id="share-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
      className="fixed inset-0 z-[60] bg-slate-950/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-150"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl border shadow-2xl overflow-hidden transition-colors"
        style={{
          backgroundColor: 'var(--app-surface, #ffffff)',
          borderColor: 'var(--app-border, #e2e8f0)',
          color: 'var(--app-text-primary, #0f172a)',
        }}
      >
        {/* Modal Header */}
        <div
          className="flex items-center justify-between px-5 py-4 border-b"
          style={{ borderColor: 'var(--app-border, #e2e8f0)' }}
        >
          <div className="flex items-center gap-2.5 min-w-0 pr-3">
            <Share2 className="w-5 h-5 text-orange-500 shrink-0" />
            <h2
              id="share-modal-title"
              className="text-base sm:text-lg font-bold tracking-tight truncate"
              style={{ color: 'var(--app-text-primary, #0f172a)' }}
            >
              {labels.sharePrefix} {title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={labels.closeAria}
            className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 space-y-5">
          {/* Copy Preview Box */}
          <div
            className="rounded-2xl border p-4 flex items-start justify-between gap-3"
            style={{
              backgroundColor: 'var(--app-subsurface, #f8fafc)',
              borderColor: 'var(--app-border, #e2e8f0)',
            }}
          >
            <div className="min-w-0 flex-1 space-y-1.5">
              <p
                className="text-sm leading-relaxed break-words"
                style={{ color: 'var(--app-text-secondary, #334155)' }}
              >
                {shareSummary}
              </p>
              <p className="text-xs sm:text-sm font-medium text-blue-600 dark:text-blue-400 break-all">
                {url}
              </p>
              {copied && (
                <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 pt-0.5">
                  {labels.copied}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={handleCopy}
              aria-label={labels.copyAria}
              title={labels.copyAria}
              className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
            >
              {copied ? (
                <Check className="w-4.5 h-4.5 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <Copy className="w-4.5 h-4.5 text-slate-600 dark:text-slate-300" />
              )}
            </button>
          </div>

          {/* Choose Platform Section */}
          <div className="space-y-3">
            <p
              className="text-sm font-semibold"
              style={{ color: 'var(--app-text-secondary, #334155)' }}
            >
              {labels.choosePlatform}
            </p>

            <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
              {platforms.map((platform) => (
                <a
                  key={platform.id}
                  href={platform.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900/50 hover:bg-slate-50 dark:hover:bg-slate-800/80 hover:border-slate-300 dark:hover:border-slate-600 transition-all min-h-[48px] group"
                >
                  {platform.icon}
                  <span
                    className="text-sm font-semibold truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors"
                    style={{ color: 'var(--app-text-primary, #0f172a)' }}
                  >
                    {platform.name}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
