import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Play, Volume2 } from 'lucide-react';
import {
  portfolioCategories,
  portfolioItems,
  type PortfolioCategory,
  type PortfolioItem,
} from '../data/portfolio';
import SectionBackdrop from './SectionBackdrop';

interface PortfolioProps {
  onOpenProject: (item: PortfolioItem) => void;
}

interface ReelCardProps {
  item: PortfolioItem;
  index: number;
  onOpen: (item: PortfolioItem) => void;
}

function ReelCard({ item, index, onOpen }: ReelCardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isHovering, setIsHovering] = useState(false);

  const handleLoadedMetadata = () => {
    const vid = videoRef.current;
    if (vid && !isHovering) {
      vid.currentTime = item.previewTime;
    }
  };

  const handleMouseEnter = () => {
    setIsHovering(true);
    const vid = videoRef.current;
    if (vid) {
      vid.currentTime = 0;
      vid.play().catch(() => {
        // Ignore autoplay promise rejections on browsers with strict media policies
      });
    }
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    const vid = videoRef.current;
    if (vid) {
      vid.pause();
      vid.currentTime = item.previewTime;
    }
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.18 } }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.025, y: -5 }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group overflow-hidden rounded-2xl border border-white/10 bg-[#101115] transition-colors duration-200 hover:border-amber-400/50 hover:bg-[#13151B]"
    >
      <button
        type="button"
        onClick={() => onOpen(item)}
        className="flex h-full w-full flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-400"
      >
        {/* 9:16 Vertical Reel Frame */}
        <div className="relative aspect-[9/14] w-full overflow-hidden bg-black">
          <video
            ref={videoRef}
            src={item.videoUrl}
            muted
            loop
            playsInline
            preload="metadata"
            onLoadedMetadata={handleLoadedMetadata}
            aria-label={`${item.title} video preview`}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />

          {/* Contrast Scrim */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/20"
            aria-hidden="true"
          />

          {/* Center Play Button */}
          <div
            className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-200 ${
              isHovering ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-black/65 text-white backdrop-blur-sm transition-transform duration-200 group-hover:scale-110 group-hover:border-amber-400 group-hover:bg-amber-500 group-hover:text-zinc-950">
              <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
            </span>
          </div>

          {/* Bottom Bar inside Frame */}
          <div className="absolute right-4 bottom-3.5 left-4 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-200">
              <Volume2 className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
              <span>Watch with sound</span>
            </span>
            <span className="font-mono text-xs font-medium text-amber-300 tabular-nums">
              {item.duration}
            </span>
          </div>
        </div>

        {/* Card Body: Unboxed Metadata */}
        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
              <span className="font-medium text-amber-400">{item.category}</span>
              <span aria-hidden="true">·</span>
              <span>{item.aspectLabel}</span>
            </div>

            <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-white transition-colors duration-150 group-hover:text-amber-300 sm:text-xl">
              {item.title}
            </h3>

            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-zinc-400">
              {item.summary}
            </p>
          </div>

          <p className="mt-4 border-t border-white/10 pt-3.5 text-xs text-zinc-500">
            {item.tools}
          </p>
        </div>
      </button>
    </motion.article>
  );
}

export default function Portfolio({ onOpenProject }: PortfolioProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') {
      return portfolioItems;
    }
    return portfolioItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="portfolio"
      className="relative overflow-hidden border-t border-white/10 py-20 sm:py-24"
    >
      <SectionBackdrop variant="portfolio" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Controls */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 12 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"
        >
          <div>
            <p className="text-xs font-medium tracking-wide text-amber-400 sm:text-sm">Portfolio</p>
            <h2 className="mt-3 max-w-xl text-balance font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Edited works & CapCut reel showcase.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400">
              Watch my actual CapCut edits — from energetic event recaps to cutout speed ramps and
              custom intro sequences. Hover to preview or tap any reel to watch in full with sound.
            </p>
          </div>

          {/* Interactive Category Filter Bar with Gliding Active Highlight */}
          <div
            role="tablist"
            aria-label="Filter portfolio by edit style"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#101115] p-1.5"
          >
            {portfolioCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative min-h-9 shrink-0 whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                    isActive ? 'font-semibold text-zinc-950' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="portfolioActivePill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-amber-500"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* 3-Column Vertical Reel Grid with AnimatePresence */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <ReelCard key={item.id} item={item} index={idx} onOpen={onOpenProject} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
