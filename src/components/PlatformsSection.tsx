import { ArrowUpRight } from 'lucide-react';
import { artistConfig } from '../data/artistConfig';
import { isValidConfiguredUrl } from '../utils/linkValidation';
import { PlatformIcon } from './PlatformIcons';

export function PlatformsSection() {
  // Only expose platforms that have a verified, non-generic official artist profile URL
  const configuredProfiles = artistConfig.artistProfiles.filter((profile) =>
    isValidConfiguredUrl(profile.url, profile.id, 'profile')
  );

  return (
    <section
      id="platforms"
      className="py-20 sm:py-24 lg:py-28 bg-[#09090C] border-t border-white/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-14">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#D4AF37]">
            Official Artist Profiles
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#F7F5F0] uppercase">
            Listen Everywhere
          </h2>
          <p className="mt-4 text-base text-[#A09C94] leading-relaxed">
            Visit {artistConfig.artistName}&apos;s verified artist profiles across official global
            and Indian streaming platforms.
          </p>
        </div>

        {configuredProfiles.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {configuredProfiles.map((profile) => (
              <a
                key={profile.id}
                href={profile.url.trim()}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl bg-[#0E0E12] border border-white/10 hover:border-[#D4AF37]/55 p-5 flex items-center justify-between gap-4 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-lg bg-[#16161C] border border-white/10 group-hover:border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] shrink-0 transition-colors">
                    <PlatformIcon id={profile.id} className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-[#F7F5F0] truncate">
                      {profile.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium tracking-[0.1em] uppercase text-[#A09C94] group-hover:text-[#D4AF37] transition-colors">
                      Artist Profile
                    </p>
                  </div>
                </div>

                <ArrowUpRight className="w-4 h-4 text-[#A09C94] group-hover:text-[#D4AF37] transition-colors shrink-0" />
              </a>
            ))}
          </div>
        ) : (
          <div className="rounded-xl bg-[#0E0E12] border border-white/10 p-6 sm:p-8">
            <p className="text-sm font-medium text-[#F7F5F0]">
              Official Artist Profile URLs Pending Configuration
            </p>
            <p className="mt-2 text-sm text-[#A09C94] leading-relaxed max-w-2xl">
              To keep all links accurate, unconfigured and generic platform homepage buttons are
              automatically hidden. Add your exact artist profile URLs under{' '}
              <code className="font-mono text-xs text-[#D4AF37]">artistProfiles</code> in{' '}
              <code className="font-mono text-xs text-[#F7F5F0]">src/data/artistConfig.ts</code>{' '}
              to publish your verified Spotify, YouTube, Apple Music, JioSaavn, and Amazon Music
              profile cards here.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
