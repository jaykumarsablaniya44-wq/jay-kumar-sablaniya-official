import { useEffect, useState } from 'react';
import { ArrowUpRight, Play, X } from 'lucide-react';
import { artistConfig, type MusicVideoItem } from '../data/artistConfig';
import { isValidConfiguredUrl, isValidYoutubeEmbedId } from '../utils/linkValidation';
import { ArtworkImage } from './ArtworkImage';

export function VideosSection() {
  const [activeEmbedVideo, setActiveEmbedVideo] = useState<MusicVideoItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveEmbedVideo(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const hasChannelUrl = isValidConfiguredUrl(
    artistConfig.heroYoutubeWatchUrl,
    'youtube',
    'profile'
  );

  if (artistConfig.musicVideos.length === 0) {
    return null;
  }

  return (
    <section
      id="videos"
      className="py-20 sm:py-24 lg:py-28 bg-[#060608] border-t border-white/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#D4AF37]">
              Visuals &amp; Live Sessions
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#F7F5F0]">
              Music Videos
            </h2>
          </div>

          {hasChannelUrl && (
            <a
              href={artistConfig.heroYoutubeWatchUrl.trim()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#D4AF37] hover:text-[#E6C65A] transition-colors whitespace-nowrap"
            >
              <span>Official YouTube Channel</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {artistConfig.musicVideos.map((video) => {
            const hasEmbed = isValidYoutubeEmbedId(video.youtubeEmbedId);
            const hasVideoUrl = isValidConfiguredUrl(video.youtubeUrl, 'youtube', 'video');

            return (
              <article
                key={video.id}
                className="group rounded-xl bg-[#0E0E12] border border-white/10 hover:border-[#D4AF37]/45 overflow-hidden flex flex-col transition-colors"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-[#14141A]">
                  <ArtworkImage
                    src={video.thumbnail}
                    alt={`${video.title} video thumbnail`}
                    title={video.title}
                    subtitle={video.releaseDate}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#060608]/85 via-[#060608]/25 to-transparent"
                  />

                  {hasEmbed ? (
                    <button
                      type="button"
                      onClick={() => setActiveEmbedVideo(video)}
                      aria-label={`Play ${video.title}`}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <span className="w-14 h-14 rounded-full bg-[#D4AF37] text-[#060608] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                        <Play className="w-6 h-6 ml-0.5 fill-current" />
                      </span>
                    </button>
                  ) : hasVideoUrl ? (
                    <a
                      href={video.youtubeUrl.trim()}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Watch ${video.title} on YouTube`}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <span className="w-14 h-14 rounded-full bg-[#D4AF37] text-[#060608] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                        <Play className="w-6 h-6 ml-0.5 fill-current" />
                      </span>
                    </a>
                  ) : null}
                </div>

                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-xs text-[#A09C94]">
                    <span className="text-[#D4AF37] font-medium uppercase tracking-[0.12em]">
                      Music Video
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{video.releaseDate}</span>
                    {video.duration && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{video.duration}</span>
                      </>
                    )}
                  </div>

                  <h3 className="mt-2.5 font-display text-2xl sm:text-3xl font-semibold text-[#F7F5F0] leading-snug">
                    {video.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-[#A09C94] leading-relaxed flex-1">
                    {video.description}
                  </p>

                  <div className="mt-6 pt-4 border-t border-white/8 flex flex-wrap items-center justify-between gap-3">
                    {hasEmbed ? (
                      <button
                        type="button"
                        onClick={() => setActiveEmbedVideo(video)}
                        className="min-h-[42px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase bg-[#D4AF37] text-[#060608] rounded-md hover:bg-[#E6C65A] transition-colors"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Watch Video</span>
                      </button>
                    ) : hasVideoUrl ? (
                      <a
                        href={video.youtubeUrl.trim()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[42px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase bg-[#16161C] hover:bg-[#D4AF37] text-[#F7F5F0] hover:text-[#060608] border border-white/15 hover:border-[#D4AF37] rounded-md transition-colors"
                      >
                        <Play className="w-3.5 h-3.5" />
                        <span>Watch Video</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <p className="text-xs font-mono tracking-[0.1em] uppercase text-[#A09C94]">
                        YouTube video link pending configuration
                      </p>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Privacy-Enhanced YouTube Modal (Only used when a valid 11-char youtubeEmbedId is configured) */}
      {activeEmbedVideo && isValidYoutubeEmbedId(activeEmbedVideo.youtubeEmbedId) && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
          onClick={() => setActiveEmbedVideo(null)}
        >
          <div
            className="w-full max-w-4xl rounded-2xl bg-[#0E0E12] border border-white/15 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 flex items-center justify-between gap-4 border-b border-white/10">
              <h3
                id="video-modal-title"
                className="font-display text-xl sm:text-2xl font-semibold text-[#F7F5F0] truncate"
              >
                {activeEmbedVideo.title}
              </h3>
              <button
                type="button"
                onClick={() => setActiveEmbedVideo(null)}
                aria-label="Close video player"
                className="w-10 h-10 rounded-md border border-white/15 flex items-center justify-center text-[#A09C94] hover:text-[#F7F5F0] transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${activeEmbedVideo.youtubeEmbedId!.trim()}?rel=0&autoplay=1`}
                title={activeEmbedVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
