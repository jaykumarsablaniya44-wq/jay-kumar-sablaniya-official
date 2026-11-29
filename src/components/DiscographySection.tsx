import { useMemo, useState } from 'react';
import { Disc3, Headphones, Play, Search, X } from 'lucide-react';
import {
  artistConfig,
  getPublishedSongs,
  getValidatedSongPlatforms,
  type SongRecord,
} from '../data/artistConfig';
import {
  findDuplicateSongUrls,
  isValidConfiguredUrl,
  isValidYoutubeEmbedId,
} from '../utils/linkValidation';
import { ArtworkImage } from './ArtworkImage';
import { PlatformIcon } from './PlatformIcons';

type SongFilter = 'All Songs' | 'Singles' | 'Albums' | 'Music Videos';

const FILTER_OPTIONS: SongFilter[] = ['All Songs', 'Singles', 'Albums', 'Music Videos'];

interface DiscographySectionProps {
  onOpenSongDetail: (song: SongRecord) => void;
  onOpenPlatformSelector: (song: SongRecord) => void;
}

export function DiscographySection({
  onOpenSongDetail,
  onOpenPlatformSelector,
}: DiscographySectionProps) {
  const [activeFilter, setActiveFilter] = useState<SongFilter>('All Songs');
  const [searchQuery, setSearchQuery] = useState('');

  // Only publish verified releases in the public catalog
  const publishedSongs = useMemo(() => getPublishedSongs(artistConfig.songs), []);

  // Audit catalog for accidental duplicate URLs reused across different songs
  const duplicateFlags = useMemo(() => findDuplicateSongUrls(publishedSongs), [publishedSongs]);

  // Sort verified releases newest-first, then apply search & filter
  const visibleSongs = useMemo(() => {
    const sorted = [...publishedSongs].sort((a, b) =>
      b.releaseDate.localeCompare(a.releaseDate)
    );

    return sorted.filter((song) => {
      const matchesFilter =
        activeFilter === 'All Songs' ||
        (activeFilter === 'Singles' &&
          (song.releaseType === 'Single' ||
            song.releaseType === 'EP' ||
            song.releaseType === 'Featured Song' ||
            song.releaseType === 'DJ Mix')) ||
        (activeFilter === 'Albums' && song.releaseType === 'Album') ||
        (activeFilter === 'Music Videos' &&
          (song.releaseType === 'Music Video' ||
            isValidConfiguredUrl(song.platforms.youtube, 'youtube', 'song') ||
            isValidYoutubeEmbedId(song.youtubeEmbedId)));

      if (!matchesFilter) return false;

      const query = searchQuery.trim().toLowerCase();
      if (!query) return true;

      return (
        song.title.toLowerCase().includes(query) ||
        song.artist.toLowerCase().includes(query) ||
        (song.collaboratingArtists && song.collaboratingArtists.toLowerCase().includes(query)) ||
        (song.genre && song.genre.toLowerCase().includes(query)) ||
        song.releaseType.toLowerCase().includes(query) ||
        song.description.toLowerCase().includes(query)
      );
    });
  }, [publishedSongs, activeFilter, searchQuery]);

  return (
    <section
      id="music"
      className="py-20 sm:py-24 lg:py-28 bg-[#060608] border-t border-white/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#D4AF37]">
              Verified Music Catalog
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#F7F5F0] uppercase">
              All My Released Songs
            </h2>
          </div>

          {/* Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter released songs"
            className="flex items-center gap-1.5 p-1.5 rounded-lg bg-[#0E0E12] border border-white/10 overflow-x-auto max-w-full"
          >
            {FILTER_OPTIONS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#D4AF37] text-[#060608] font-semibold'
                      : 'text-[#A09C94] hover:text-[#F7F5F0] hover:bg-white/5'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Search & Sort Summary Bar */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative w-full sm:max-w-md">
            <Search
              className="w-4 h-4 text-[#A09C94] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search songs, genres, or collaborators..."
              aria-label="Search released songs"
              className="w-full min-h-[44px] pl-10 pr-10 py-2.5 rounded-lg bg-[#0E0E12] border border-white/12 text-sm text-[#F7F5F0] placeholder:text-[#A09C94]/70 focus:border-[#D4AF37]/70 focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded flex items-center justify-center text-[#A09C94] hover:text-[#F7F5F0]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <p className="text-xs font-mono tracking-[0.12em] uppercase text-[#A09C94] tabular-nums">
            {visibleSongs.length} Verified {visibleSongs.length === 1 ? 'Release' : 'Releases'} ·
            Newest First
          </p>
        </div>

        {/* Songs Grid */}
        {visibleSongs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {visibleSongs.map((song) => {
              const validPlatforms = getValidatedSongPlatforms(song);
              const validYoutubeUrl = isValidConfiguredUrl(
                song.platforms.youtube,
                'youtube',
                'song'
              )
                ? song.platforms.youtube!.trim()
                : null;
              const hasVideo = Boolean(validYoutubeUrl || isValidYoutubeEmbedId(song.youtubeEmbedId));
              const hasDuplicateFlag = Boolean(duplicateFlags[song.id]?.length);

              return (
                <article
                  key={song.id}
                  onClick={() => onOpenSongDetail(song)}
                  className="group cursor-pointer flex flex-col rounded-xl bg-[#0E0E12] border border-white/10 hover:border-[#D4AF37]/50 transition-colors overflow-hidden"
                >
                  <div className="aspect-square w-full overflow-hidden bg-[#14141A] border-b border-white/8">
                    <ArtworkImage
                      src={song.artwork}
                      fallbackSrc={song.fallbackArtwork}
                      alt={`${song.title} artwork by ${song.artist}`}
                      title={song.title}
                      subtitle={`${song.releaseType} · ${song.displayReleaseDate}`}
                      variant={song.artworkVariant ?? 'vinyl'}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>

                  <div className="p-5 sm:p-6 flex flex-col flex-1">
                    {/* Clean unboxed metadata */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#A09C94]">
                      <span className="text-[#D4AF37] font-medium uppercase tracking-[0.12em]">
                        {song.releaseType}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{song.displayReleaseDate}</span>
                      {song.genre && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{song.genre}</span>
                        </>
                      )}
                    </div>

                    <h3 className="mt-2.5 font-display text-2xl font-semibold text-[#F7F5F0] group-hover:text-[#E6C65A] transition-colors leading-snug">
                      {song.title}
                    </h3>

                    <p className="mt-1 text-xs font-medium text-[#A09C94]">
                      {song.artist}
                      {song.collaboratingArtists ? ` · ${song.collaboratingArtists}` : ''}
                    </p>

                    <p className="mt-3 text-sm text-[#A09C94] leading-relaxed flex-1">
                      {song.description}
                    </p>

                    <div className="mt-5 pt-4 border-t border-white/8">
                      {validPlatforms.length > 0 && (
                        <div className="flex items-center justify-between gap-3 mb-4">
                          <div className="flex items-center gap-2 text-[#D4AF37]">
                            {validPlatforms.slice(0, 6).map((p) => (
                              <span key={p.key} title={p.name}>
                                <PlatformIcon id={p.platformId} className="w-4 h-4" />
                              </span>
                            ))}
                          </div>
                          <span className="text-[11px] font-mono text-[#A09C94] tabular-nums">
                            {validPlatforms.length}{' '}
                            {validPlatforms.length === 1 ? 'Platform' : 'Platforms'}
                          </span>
                        </div>
                      )}

                      {hasDuplicateFlag && (
                        <p className="mb-3 text-[11px] font-mono text-amber-400">
                          Flagged: Duplicate URL detected — verify unique track link
                        </p>
                      )}

                      <div className="flex flex-wrap items-center gap-2.5">
                        {validPlatforms.length > 0 && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenPlatformSelector(song);
                            }}
                            className="min-h-[42px] flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold tracking-[0.12em] uppercase bg-[#D4AF37] text-[#060608] hover:bg-[#E6C65A] rounded-md transition-colors whitespace-nowrap"
                          >
                            <Headphones className="w-3.5 h-3.5" />
                            <span>Listen</span>
                          </button>
                        )}

                        {hasVideo &&
                          (validYoutubeUrl ? (
                            <a
                              href={validYoutubeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold tracking-[0.12em] uppercase bg-[#16161C] text-[#F7F5F0] border border-white/15 hover:border-[#D4AF37]/60 rounded-md transition-colors whitespace-nowrap"
                            >
                              <Play className="w-3.5 h-3.5 text-[#D4AF37]" />
                              <span>Watch</span>
                            </a>
                          ) : (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onOpenSongDetail(song);
                              }}
                              className="min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold tracking-[0.12em] uppercase bg-[#16161C] text-[#F7F5F0] border border-white/15 hover:border-[#D4AF37]/60 rounded-md transition-colors whitespace-nowrap"
                            >
                              <Play className="w-3.5 h-3.5 text-[#D4AF37]" />
                              <span>Watch</span>
                            </button>
                          ))}

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenSongDetail(song);
                          }}
                          className="min-h-[42px] inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-[0.12em] uppercase bg-[#16161C] text-[#F7F5F0] border border-white/15 hover:border-[#D4AF37]/60 rounded-md transition-colors whitespace-nowrap"
                        >
                          Song Page
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-xl bg-[#0E0E12] border border-white/10 p-10 text-center">
            <Disc3 className="w-8 h-8 text-[#D4AF37] mx-auto mb-3" />
            <p className="font-display text-2xl text-[#F7F5F0]">No Matching Releases Found</p>
            <p className="mt-2 text-sm text-[#A09C94] max-w-md mx-auto">
              Try clearing your search filter or switching back to All Songs.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter('All Songs');
                setSearchQuery('');
              }}
              className="mt-5 min-h-[42px] inline-flex items-center justify-center px-5 py-2 text-xs font-semibold tracking-[0.12em] uppercase bg-[#D4AF37] text-[#060608] rounded-md hover:bg-[#E6C65A] transition-colors"
            >
              Show All Songs
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
