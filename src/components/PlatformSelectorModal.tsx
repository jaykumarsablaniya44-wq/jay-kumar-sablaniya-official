import { useEffect } from 'react';
import { ArrowUpRight, Music2, X } from 'lucide-react';
import { getValidatedSongPlatforms, type SongRecord } from '../data/artistConfig';
import { ArtworkImage } from './ArtworkImage';
import { PlatformIcon } from './PlatformIcons';

interface PlatformSelectorModalProps {
  song: SongRecord | null;
  onClose: () => void;
}

export function PlatformSelectorModal({ song, onClose }: PlatformSelectorModalProps) {
  useEffect(() => {
    if (!song) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [song, onClose]);

  if (!song) return null;

  const validPlatforms = getValidatedSongPlatforms(song);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="platform-selector-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg rounded-t-2xl sm:rounded-2xl bg-[#0E0E12] border border-white/15 p-6 sm:p-7 shadow-2xl max-h-[88vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-mono tracking-[0.18em] uppercase text-[#D4AF37]">
              Official Song Stream
            </p>
            <h3
              id="platform-selector-title"
              className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#F7F5F0] uppercase tracking-tight"
            >
              Where Would You Like To Listen?
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close platform selector"
            className="w-10 h-10 rounded-md border border-white/15 flex items-center justify-center text-[#A09C94] hover:text-[#F7F5F0] hover:border-white/30 transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Song Summary */}
        <div className="mt-5 flex items-center gap-4 p-3.5 rounded-xl bg-[#14141A] border border-white/8">
          <div className="w-14 h-14 rounded-lg overflow-hidden border border-white/10 shrink-0 bg-[#060608]">
            <ArtworkImage
              src={song.artwork}
              alt={`${song.title} artwork`}
              title={song.title}
              variant={song.artworkVariant ?? 'vinyl'}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <p className="font-display text-xl font-semibold text-[#F7F5F0] truncate">
              {song.title}
            </p>
            <p className="text-xs text-[#A09C94] truncate">
              {song.artist} · {song.displayReleaseDate}
            </p>
          </div>
        </div>

        {/* Validated Song-Specific Streaming Links */}
        {validPlatforms.length > 0 ? (
          <div className="mt-5 space-y-2.5">
            {validPlatforms.map((platform) => (
              <a
                key={platform.key}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group min-h-[48px] flex items-center justify-between gap-3 px-4 py-3 rounded-lg bg-[#16161C] border border-white/10 hover:border-[#D4AF37]/60 hover:bg-[#1B1B24] transition-colors"
              >
                <span className="flex items-center gap-3.5 min-w-0">
                  <span className="text-[#D4AF37] shrink-0">
                    <PlatformIcon id={platform.platformId} className="w-5 h-5" />
                  </span>
                  <span className="text-sm font-medium text-[#F7F5F0] truncate">
                    {platform.name}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#A09C94] group-hover:text-[#D4AF37] transition-colors shrink-0">
                  <span>Open Track</span>
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </a>
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-xl bg-[#14141A] border border-white/10 p-5 text-center">
            <Music2 className="w-6 h-6 text-[#D4AF37] mx-auto mb-2.5" />
            <p className="text-sm font-medium text-[#F7F5F0]">
              Streaming links are not configured for this song yet.
            </p>
            <p className="mt-1.5 text-xs text-[#A09C94] leading-relaxed">
              Add the verified song URLs for &ldquo;{song.title}&rdquo; in{' '}
              <code className="font-mono text-[#D4AF37]">src/data/artistConfig.ts</code> to enable
              direct playback links.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
