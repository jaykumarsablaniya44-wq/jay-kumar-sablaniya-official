import { ArrowUpRight, Calendar, Disc3, Headphones } from 'lucide-react';
import {
  artistConfig,
  getValidatedSongPlatforms,
  type SongRecord,
} from '../data/artistConfig';
import { ArtworkImage } from './ArtworkImage';
import { PlatformIcon } from './PlatformIcons';

interface LatestReleaseSectionProps {
  onOpenSongDetail: (song: SongRecord) => void;
  onOpenPlatformSelector: (song: SongRecord) => void;
}

export function LatestReleaseSection({
  onOpenSongDetail,
  onOpenPlatformSelector,
}: LatestReleaseSectionProps) {
  const latestSong =
    artistConfig.songs.find((s) => s.id === artistConfig.latestReleaseId) ??
    artistConfig.songs[0];

  if (!latestSong) return null;

  const activePlatforms = getValidatedSongPlatforms(latestSong);

  return (
    <section
      id="latest-release"
      className="py-20 sm:py-24 lg:py-28 bg-[#09090C] border-t border-white/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#D4AF37]">
              Latest Release
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#F7F5F0]">
              Featured Single
            </h2>
          </div>
          <p className="text-xs font-mono tracking-[0.12em] uppercase text-[#A09C94] tabular-nums">
            Release Date · {latestSong.displayReleaseDate}
          </p>
        </div>

        <div className="rounded-2xl bg-[#0E0E12] border border-white/10 p-5 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Album Cover Artwork */}
            <div className="lg:col-span-5">
              <button
                type="button"
                onClick={() => onOpenSongDetail(latestSong)}
                aria-label={`View song details for ${latestSong.title}`}
                className="block w-full max-w-md mx-auto rounded-xl overflow-hidden border border-[#D4AF37]/25 hover:border-[#D4AF37]/60 bg-[#060608] transition-colors"
              >
                <div className="aspect-square w-full">
                  <ArtworkImage
                    src={latestSong.artwork}
                    alt={`${latestSong.title} official cover artwork by ${latestSong.artist}`}
                    title={latestSong.title}
                    subtitle={latestSong.artist}
                    variant={latestSong.artworkVariant ?? 'horizon'}
                    className="w-full h-full object-cover"
                  />
                </div>
              </button>
            </div>

            {/* Release Details & Validated Streaming Buttons */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#A09C94]">
                <span className="inline-flex items-center gap-1.5 text-[#D4AF37] font-medium uppercase tracking-[0.14em]">
                  <Disc3 className="w-3.5 h-3.5" />
                  Latest {latestSong.releaseType}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                  <Calendar className="w-3.5 h-3.5" />
                  {latestSong.displayReleaseDate}
                </span>
                {latestSong.genre && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{latestSong.genre}</span>
                  </>
                )}
                {latestSong.duration && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{latestSong.duration}</span>
                  </>
                )}
              </div>

              <h3 className="mt-4 font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#F7F5F0]">
                {latestSong.title}
              </h3>

              <p className="mt-2 text-base font-medium text-[#D4AF37]">{latestSong.artist}</p>

              <p className="mt-5 text-base text-[#A09C94] leading-relaxed max-w-2xl">
                {latestSong.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {activePlatforms.length > 0 && (
                  <button
                    type="button"
                    onClick={() => onOpenPlatformSelector(latestSong)}
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase bg-[#D4AF37] text-[#060608] rounded-md hover:bg-[#E6C65A] transition-colors whitespace-nowrap"
                  >
                    <Headphones className="w-4 h-4" />
                    <span>Listen Now</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => onOpenSongDetail(latestSong)}
                  className="min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase bg-[#16161C] text-[#F7F5F0] border border-white/15 hover:border-[#D4AF37]/60 rounded-md transition-colors whitespace-nowrap"
                >
                  View Song Details
                </button>
              </div>

              {/* Direct Song-Specific Streaming Platform Buttons — strictly validated */}
              <div className="mt-8 pt-7 border-t border-white/10">
                {activePlatforms.length > 0 ? (
                  <>
                    <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#A09C94] mb-4">
                      Stream This Song On Official Platforms
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
                      {activePlatforms.map((platform) => (
                        <a
                          key={platform.key}
                          href={platform.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group min-h-[46px] flex items-center justify-between gap-3 px-4 py-3 rounded-lg bg-[#14141A] border border-white/10 hover:border-[#D4AF37]/60 hover:bg-[#191921] transition-colors"
                        >
                          <span className="flex items-center gap-3 min-w-0">
                            <span className="text-[#D4AF37] shrink-0">
                              <PlatformIcon id={platform.platformId} className="w-5 h-5" />
                            </span>
                            <span className="text-sm font-medium text-[#F7F5F0] truncate">
                              {platform.name}
                            </span>
                          </span>
                          <ArrowUpRight className="w-4 h-4 text-[#A09C94] group-hover:text-[#D4AF37] transition-colors shrink-0" />
                        </a>
                      ))}
                    </div>
                  </>
                ) : (
                  <p className="text-xs font-mono tracking-[0.1em] uppercase text-[#A09C94]">
                    Song-specific streaming links for {latestSong.title} are not configured yet —
                    add verified track URLs in src/data/artistConfig.ts.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
