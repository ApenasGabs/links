import { useState, type ReactElement } from "react";
import { Check, Copy, ExternalLink, Share2, X } from "lucide-react";

interface ShareModalProps {
  title: string;
  url: string;
  onClose: () => void;
}

export const ShareModal = ({
  title,
  url,
  onClose,
}: ShareModalProps): ReactElement => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleNativeShare = async (): Promise<void> => {
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title, url });
      } catch {
        // User canceled native share dialog
      }
    } else {
      await handleCopy();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/50 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl border border-sky-100 text-[#0B3C5D] animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <h3 id="share-modal-title" className="text-lg font-bold text-[#0B3C5D]">
            Compartilhar link
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors"
            aria-label="Fechar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4 rounded-2xl bg-sky-50/80 p-4 border border-sky-100">
          <p className="text-sm font-bold text-[#0B3C5D] truncate">{title}</p>
          <p className="text-xs text-sky-800/80 truncate mt-0.5">{url}</p>
        </div>

        <div className="mt-5 flex flex-col gap-2.5">
          <button
            type="button"
            onClick={() => void handleCopy()}
            className="flex w-full items-center justify-center gap-2.5 rounded-2xl bg-[#0B3C5D] px-4 py-3.5 text-sm font-semibold text-white hover:bg-[#092f4a] transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-300" />
                <span>Link copiado para a área de transferência!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copiar link</span>
              </>
            )}
          </button>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => void handleNativeShare()}
              className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-[#0B3C5D] hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              <span>Compartilhar</span>
            </button>

            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-[#0B3C5D] hover:bg-slate-50 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Abrir link</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
