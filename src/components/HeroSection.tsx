import { ArrowRight, Headphones, Play, Radio } from 'lucide-react';
import { artistConfig, getPublishedSongs, type SongRecord } from '../data/artistConfig';
import { isValidConfiguredUrl } from '../utils/linkValidation';
import { ArtworkImage } from './ArtworkImage';

const VISUALIZER_BARS = [
  { duration: '1.15s', delay: '0s', height: 'h-6' },
  { duration: '0.95s', delay: '0.18s', height: 'h-10' },
  { duration: '1.35s', delay: '0.32s', height: 'h-8' },
  { duration: '0.85s', delay: '0.09s', height: 'h-12' },
  { duration: '1.25s', delay: '0.45s', height: 'h-7' },
  { duration: '1.05s', delay: '0.22s', height: 'h-11' },
  { duration: '1.4s', delay: '0.52s', height: 'h-9' },
  { duration: '0.9s', delay: '0.14s', height: 'h-6' },
];

interface HeroSectionProps {
  onOpenSongDetail: (song: SongRecord) => void;
}

export function HeroSection({ onOpenSongDetail }: HeroSectionProps) {
  const hasYoutubeUrl = isValidConfiguredUrl(
    artistConfig.heroYoutubeWatchUrl,
    'youtube',
    'profile'
  );
  const published = getPublishedSongs(artistConfig.songs);
  const latestRelease =
    published.find((s) => s.id === artistConfig.latestReleaseId) ?? published[0];

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-1rem)] pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 overflow-hidden bg-[#060608]"
    >
      {/* Subtle Champagne-Gold Atmospheric Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 50% at 72% 28%, rgba(212, 175, 55, 0.12), transparent 70%), radial-gradient(ellipse 50% 45% at 15% 75%, rgba(212, 175, 55, 0.06), transparent 70%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Artist Identity, Tagline & Actions */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="flex items-center gap-3 text-xs font-medium tracking-[0.2em] uppercase text-[#D4AF37] mb-5">
              <span>{artistConfig.artistTitle}</span>
              <span aria-hidden="true" className="text-[#A09C94]">
                ·
              </span>
              <span className="text-[#A09C94]">{artistConfig.location}</span>
            </div>

            <h1 className="font-display text-4xl sm:text-6xl xl:text-7xl font-semibold tracking-tight text-[#F7F5F0] leading-[1.03] uppercase">
              {artistConfig.artistName}
            </h1>

            <p className="mt-5 font-display italic text-2xl sm:text-3xl text-[#E6C65A] tracking-wide">
              &ldquo;{artistConfig.tagline}&rdquo;
            </p>

            <p className="mt-4 text-base sm:text-lg text-[#A09C94] max-w-xl leading-relaxed">
              {artistConfig.artistType}. Crafting emotive independent soundscapes across genres,
              languages, and cultures.
            </p>

            {/* Audio Frequency Visualizer Accent */}
            <div className="mt-7 flex items-center gap-4" aria-hidden="true">
              <div className="flex items-end gap-1 h-12 px-3 py-2 rounded-md bg-[#0E0E12] border border-white/10">
                {VISUALIZER_BARS.map((bar, idx) => (
                  <span
                    key={idx}
                    className={`eq-bar w-1 ${bar.height} rounded-xs bg-gradient-to-t from-[#D4AF37]/50 to-[#E6C65A]`}
                    style={
                      {
                        '--eq-duration': bar.duration,
                        '--eq-delay': bar.delay,
                      } as React.CSSProperties
                    }
                  />
                ))}
              </div>
              <span className="text-xs font-mono tracking-[0.14em] uppercase text-[#A09C94]">
                Independent Sound · Worldwide Streaming
              </span>
            </div>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#music"
                className="min-h-[46px] inline-flex items-center justify-center gap-2.5 px-6 py-3 text-xs font-semibold tracking-[0.14em] uppercase bg-[#D4AF37] text-[#060608] rounded-md hover:bg-[#E6C65A] transition-colors whitespace-nowrap shrink-0"
              >
                <Headphones className="w-4 h-4" />
                <span>Listen To My Music</span>
              </a>

              <a
                href="#platforms"
                className="min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-semibold tracking-[0.14em] uppercase bg-[#0E0E12]/90 text-[#F7F5F0] border border-white/15 rounded-md hover:border-[#D4AF37]/60 hover:text-[#E6C65A] transition-colors whitespace-nowrap shrink-0"
              >
                <Radio className="w-4 h-4" />
                <span>Explore All Platforms</span>
              </a>

              {hasYoutubeUrl && (
                <a
                  href={artistConfig.heroYoutubeWatchUrl.trim()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#F7F5F0] hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0"
                >
                  <Play className="w-4 h-4 text-[#D4AF37]" />
                  <span>Watch On YouTube</span>
                </a>
              )}
            </div>
          </div>

          {/* Right Column: Artist Editorial Portrait */}
          <div className="lg:col-span-5 flex">
            <div className="relative w-full aspect-[3/4] lg:aspect-auto lg:min-h-[520px] rounded-xl overflow-hidden border border-[#D4AF37]/25 bg-[#0E0E12]">
              <ArtworkImage
                src={artistConfig.profileImage}
                alt={artistConfig.profileImageAlt}
                title={artistConfig.artistName}
                subtitle={artistConfig.artistTitle}
                priority
                className="w-full h-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#060608]/90 via-[#060608]/20 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] font-mono tracking-[0.18em] uppercase text-[#D4AF37]">
                    Official Portrait
                  </p>
                  <p className="mt-1 font-display text-xl font-semibold text-[#F7F5F0]">
                    {artistConfig.artistName}
                  </p>
                </div>
                <span className="text-xs font-mono text-[#A09C94] whitespace-nowrap">
                  {artistConfig.location}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Featured Latest Release Strip Below Hero Split */}
        {latestRelease && (
          <div className="mt-10 sm:mt-14 rounded-xl bg-[#0E0E12]/90 backdrop-blur-md border border-white/10 p-4 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="flex items-center gap-4 sm:gap-5 min-w-0">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden border border-white/10 shrink-0 bg-[#16161C]">
                <ArtworkImage
                  src={latestRelease.artwork}
                  fallbackSrc={latestRelease.fallbackArtwork}
                  alt={`${latestRelease.title} cover artwork`}
                  title={latestRelease.title}
                  variant={latestRelease.artworkVariant ?? 'horizon'}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#D4AF37] font-medium tracking-[0.14em] uppercase">
                  <span>Featured Release</span>
                  <span aria-hidden="true" className="text-[#A09C94]">
                    ·
                  </span>
                  <span className="text-[#A09C94] font-mono tabular-nums">
                    {latestRelease.displayReleaseDate}
                  </span>
                </div>
                <h2 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#F7F5F0] truncate">
                  {latestRelease.title}
                </h2>
                <p className="text-sm text-[#A09C94] truncate">{latestRelease.artist}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onOpenSongDetail(latestRelease)}
                className="w-full md:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase bg-white/8 hover:bg-[#D4AF37] text-[#F7F5F0] hover:text-[#060608] border border-white/15 hover:border-[#D4AF37] rounded-md transition-colors whitespace-nowrap"
              >
                <span>View Song Page</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
