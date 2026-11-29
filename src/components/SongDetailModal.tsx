import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  Check,
  Disc3,
  Headphones,
  Play,
  Share2,
  X,
} from 'lucide-react';
import { getValidatedSongPlatforms, type SongRecord } from '../data/artistConfig';
import { isValidConfiguredUrl, isValidYoutubeEmbedId } from '../utils/linkValidation';
import { ArtworkImage } from './ArtworkImage';
import { PlatformIcon } from './PlatformIcons';

interface SongDetailModalProps {
  song: SongRecord | null;
  onClose: () => void;
  onOpenPlatformSelector: (song: SongRecord) => void;
}

export function SongDetailModal({
  song,
  onClose,
  onOpenPlatformSelector,
}: SongDetailModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
    if (!song) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [song, onClose]);

  if (!song) return null;

  const validPlatforms = getValidatedSongPlatforms(song);
  const spotifyUrl = isValidConfiguredUrl(song.platforms.spotify, 'spotify', 'song')
    ? song.platforms.spotify!.trim()
    : null;
  const youtubeUrl = isValidConfiguredUrl(song.platforms.youtube, 'youtube', 'song')
    ? song.platforms.youtube!.trim()
    : null;
  const appleMusicUrl = isValidConfiguredUrl(song.platforms.appleMusic, 'appleMusic', 'song')
    ? song.platforms.appleMusic!.trim()
    : null;
  const hasEmbedVideo = isValidYoutubeEmbedId(song.youtubeEmbedId);

  const primaryAudioPlatform =
    validPlatforms.find((p) => p.key !== 'youtube') ?? validPlatforms[0] ?? null;

  const handleShare = async () => {
    const shareUrl = window.location.href;
    const shareTitle = `${song.title} — ${song.artist}`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: shareTitle,
          text: `Listen to "${song.title}" by ${song.artist}`,
          url: shareUrl,
        });
        return;
      }
    } catch {
      // User dismissed share sheet; fall through to clipboard copy if needed
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="song-detail-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl rounded-2xl bg-[#0E0E12] border border-white/15 overflow-hidden shadow-2xl max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="px-5 sm:px-7 py-4 border-b border-white/10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-[#A09C94] min-w-0">
            <span className="text-[#D4AF37] font-medium uppercase tracking-[0.14em] shrink-0">
              {song.releaseType}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono truncate">/music/{song.slug}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleShare}
              className="min-h-[40px] inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md border border-white/15 bg-[#16161C] hover:border-[#D4AF37]/60 text-xs font-medium text-[#F7F5F0] transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Link Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Share</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close song details"
              className="w-10 h-10 rounded-md border border-white/15 flex items-center justify-center text-[#A09C94] hover:text-[#F7F5F0] hover:border-white/30 transition-colors shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-5 sm:p-8">
          {/* Artwork + Core Info */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-start">
            <div className="md:col-span-5">
              <div className="aspect-square w-full max-w-xs mx-auto rounded-xl overflow-hidden border border-[#D4AF37]/25 bg-[#060608]">
                <ArtworkImage
                  src={song.artwork}
                  fallbackSrc={song.fallbackArtwork}
                  alt={`${song.title} official artwork by ${song.artist}`}
                  title={song.title}
                  subtitle={song.artist}
                  variant={song.artworkVariant ?? 'vinyl'}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="md:col-span-7 flex flex-col">
              <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#A09C94]">
                <span className="inline-flex items-center gap-1.5 text-[#D4AF37] font-medium uppercase tracking-[0.12em]">
                  <Disc3 className="w-3.5 h-3.5" />
                  {song.releaseType}
                </span>
                {song.genre && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{song.genre}</span>
                  </>
                )}
                {song.duration && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{song.duration}</span>
                  </>
                )}
              </div>

              <h3
                id="song-detail-title"
                className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#F7F5F0] leading-tight"
              >
                {song.title}
              </h3>

              <p className="mt-1.5 text-base font-medium text-[#D4AF37]">
                {song.artist}
                {song.collaboratingArtists ? ` · ft. ${song.collaboratingArtists}` : ''}
              </p>

              <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-mono text-[#A09C94] tabular-nums">
                <Calendar className="w-3.5 h-3.5" />
                <span>Released {song.displayReleaseDate}</span>
              </p>

              <p className="mt-4 text-sm sm:text-base text-[#D8D4CC] leading-relaxed">
                {song.description}
              </p>

              {/* Dedicated Song Action Buttons (rendered ONLY when verified links exist) */}
              {(primaryAudioPlatform || youtubeUrl || spotifyUrl || appleMusicUrl) && (
                <div className="mt-6 flex flex-wrap gap-3">
                  {primaryAudioPlatform && (
                    <button
                      type="button"
                      onClick={() => onOpenPlatformSelector(song)}
                      className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase bg-[#D4AF37] text-[#060608] rounded-md hover:bg-[#E6C65A] transition-colors whitespace-nowrap"
                    >
                      <Headphones className="w-4 h-4" />
                      <span>Play Song</span>
                    </button>
                  )}

                  {youtubeUrl && (
                    <a
                      href={youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase bg-[#16161C] text-[#F7F5F0] border border-white/15 hover:border-[#D4AF37]/60 rounded-md transition-colors whitespace-nowrap"
                    >
                      <Play className="w-4 h-4 text-[#D4AF37]" />
                      <span>Watch Video</span>
                    </a>
                  )}

                  {spotifyUrl && (
                    <a
                      href={spotifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase bg-[#16161C] text-[#F7F5F0] border border-white/15 hover:border-[#D4AF37]/60 rounded-md transition-colors whitespace-nowrap"
                    >
                      <PlatformIcon id="spotify" className="w-4 h-4 text-[#D4AF37]" />
                      <span>Listen On Spotify</span>
                    </a>
                  )}

                  {youtubeUrl && (
                    <a
                      href={youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase bg-[#16161C] text-[#F7F5F0] border border-white/15 hover:border-[#D4AF37]/60 rounded-md transition-colors whitespace-nowrap"
                    >
                      <PlatformIcon id="youtube" className="w-4 h-4 text-[#D4AF37]" />
                      <span>Listen On YouTube</span>
                    </a>
                  )}

                  {appleMusicUrl && (
                    <a
                      href={appleMusicUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase bg-[#16161C] text-[#F7F5F0] border border-white/15 hover:border-[#D4AF37]/60 rounded-md transition-colors whitespace-nowrap"
                    >
                      <PlatformIcon id="appleMusic" className="w-4 h-4 text-[#D4AF37]" />
                      <span>Listen On Apple Music</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Embedded Official Music Video (only if youtubeEmbedId is configured) */}
          {hasEmbedVideo && (
            <div className="mt-8 pt-6 border-t border-white/10">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#D4AF37] mb-3">
                Official Music Video
              </p>
              <div className="aspect-video w-full rounded-xl overflow-hidden border border-white/10 bg-black">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${song.youtubeEmbedId!.trim()}?rel=0`}
                  title={`${song.title} official video`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
            </div>
          )}

          {/* All Verified Streaming Platforms for This Song */}
          <div className="mt-8 pt-6 border-t border-white/10">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#A09C94] mb-4">
              Verified Streaming Links
            </p>

            {validPlatforms.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {validPlatforms.map((platform) => (
                  <a
                    key={platform.key}
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group min-h-[46px] flex items-center justify-between gap-3 px-4 py-3 rounded-lg bg-[#14141A] border border-white/10 hover:border-[#D4AF37]/60 transition-colors"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <span className="text-[#D4AF37] shrink-0">
                        <PlatformIcon id={platform.platformId} className="w-4 h-4" />
                      </span>
                      <span className="text-sm font-medium text-[#F7F5F0] truncate">
                        {platform.name}
                      </span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#A09C94] group-hover:text-[#D4AF37] transition-colors shrink-0" />
                  </a>
                ))}
              </div>
            ) : (
              <div className="rounded-xl bg-[#14141A] border border-white/10 p-4 text-sm text-[#A09C94]">
                No verified streaming links are configured yet for {song.title}.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
