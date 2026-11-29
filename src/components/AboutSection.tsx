import { artistConfig } from '../data/artistConfig';
import { ArtworkImage } from './ArtworkImage';

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 sm:py-24 lg:py-28 bg-[#09090C] border-t border-white/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Editorial Portrait Frame */}
          <div className="lg:col-span-5">
            <div className="aspect-[3/4] max-w-md mx-auto rounded-2xl overflow-hidden border border-white/10 bg-[#0E0E12]">
              <ArtworkImage
                src={artistConfig.profileImage}
                alt={artistConfig.profileImageAlt}
                title={artistConfig.artistName}
                subtitle={artistConfig.location}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* Artist Biography */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#D4AF37]">
              About The Artist
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#F7F5F0]">
              {artistConfig.artistName}
            </h2>
            <p className="mt-2 text-sm font-medium tracking-[0.12em] uppercase text-[#A09C94]">
              {artistConfig.artistType} · {artistConfig.location}
            </p>

            <div className="mt-7 space-y-5 text-base sm:text-lg text-[#D8D4CC] leading-relaxed max-w-2xl">
              {artistConfig.artistBio.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="text-xs font-mono tracking-[0.14em] uppercase text-[#A09C94]">
                  Artistic Identity
                </p>
                <p className="mt-1.5 font-display text-xl font-semibold text-[#F7F5F0]">
                  Independent Creator
                </p>
              </div>
              <div>
                <p className="text-xs font-mono tracking-[0.14em] uppercase text-[#A09C94]">
                  Origin
                </p>
                <p className="mt-1.5 font-display text-xl font-semibold text-[#F7F5F0]">
                  {artistConfig.location}
                </p>
              </div>
              <div>
                <p className="text-xs font-mono tracking-[0.14em] uppercase text-[#A09C94]">
                  Ethos
                </p>
                <p className="mt-1.5 font-display text-xl font-semibold text-[#D4AF37]">
                  {artistConfig.tagline}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
