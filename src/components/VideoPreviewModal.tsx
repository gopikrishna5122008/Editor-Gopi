import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, MessageCircle, X } from 'lucide-react';
import type { PortfolioItem } from '../data/portfolio';
import { getWhatsAppLink } from '../data/siteConfig';

interface VideoPreviewModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
}

export default function VideoPreviewModal({ item, onClose }: VideoPreviewModalProps) {
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key="video-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={onClose}
        >
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0E0F14] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Modal Header */}
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-6">
              <div className="min-w-0">
                <p className="truncate text-xs text-zinc-400">
                  <span className="font-medium text-amber-400">{item.category}</span>
                  <span className="mx-2" aria-hidden="true">
                    ·
                  </span>
                  <span>{item.aspectLabel}</span>
                  <span className="mx-2" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-mono tabular-nums">{item.duration}</span>
                </p>
                <h3
                  id="modal-project-title"
                  className="mt-1 truncate font-display text-lg font-bold text-white sm:text-xl"
                >
                  {item.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-300 transition-colors duration-150 hover:border-white/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                aria-label="Close preview modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content Split: Vertical 9:16 Video Player + Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="flex items-center justify-center bg-black p-4 sm:p-6 lg:col-span-6">
                <div className="aspect-[9/16] max-h-[68vh] w-full max-w-[320px] overflow-hidden rounded-xl border border-white/10 bg-black">
                  <video
                    key={item.id}
                    src={item.videoUrl}
                    controls
                    autoPlay
                    playsInline
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-6">
                <div>
                  <p className="text-xs font-medium tracking-wide text-amber-400">Edit Breakdown</p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">{item.summary}</p>

                  <div className="mt-6 border-t border-white/10 pt-5">
                    <p className="text-xs font-medium text-zinc-400">Editing Techniques Used</p>
                    <ul className="mt-3 space-y-2.5">
                      {item.editingHighlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2.5 text-sm text-zinc-200">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 space-y-4 rounded-xl border border-white/10 bg-[#14161D] p-4">
                  <div>
                    <p className="text-xs font-medium text-zinc-400">Workflow & Suite</p>
                    <p className="mt-1 text-xs text-zinc-200">{item.tools}</p>
                  </div>

                  <a
                    href={getWhatsAppLink(
                      `Hi Gopi krishna, I watched your "${item.title}" edit and would like a similar video.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-amber-500 px-4 py-2.5 text-xs font-semibold text-zinc-950 transition-colors duration-150 hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Request a Similar Edit on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
