import { useEffect, useState } from 'react';
import { Disc3 } from 'lucide-react';

interface ArtworkImageProps {
  src?: string;
  fallbackSrc?: string;
  alt: string;
  title: string;
  subtitle?: string;
  className?: string;
  priority?: boolean;
  variant?: 'horizon' | 'vinyl' | 'acoustic';
}

export function ArtworkImage({
  src,
  fallbackSrc,
  alt,
  title,
  subtitle,
  className = 'w-full h-full object-cover',
  priority = false,
  variant = 'vinyl',
}: ArtworkImageProps) {
  const [activeSrc, setActiveSrc] = useState<string | undefined>(src || fallbackSrc);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setActiveSrc(src || fallbackSrc);
    setHasError(false);
  }, [src, fallbackSrc]);

  const handleImageError = () => {
    if (activeSrc && fallbackSrc && activeSrc !== fallbackSrc) {
      setActiveSrc(fallbackSrc);
    } else {
      setHasError(true);
    }
  };

  if (!activeSrc || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full relative overflow-hidden bg-gradient-to-br from-[#16161C] via-[#0B0B0F] to-[#060608] flex flex-col items-center justify-center p-6 text-center select-none"
      >
        <div
          className="absolute inset-0 opacity-35 pointer-events-none"
          style={{
            background:
              variant === 'horizon'
                ? 'radial-gradient(circle at 50% 65%, rgba(212,175,55,0.28), transparent 60%)'
                : 'radial-gradient(circle at 50% 45%, rgba(212,175,55,0.22), transparent 65%)',
          }}
        />
        <div className="relative z-10 flex flex-col items-center gap-3">
          <div className="w-16 h-16 rounded-full border border-[#D4AF37]/40 bg-[#060608]/80 flex items-center justify-center text-[#D4AF37]">
            <Disc3 className="w-8 h-8" strokeWidth={1.5} />
          </div>
          <p className="font-display text-lg sm:text-xl font-semibold text-[#F7F5F0] leading-snug max-w-[16ch]">
            {title}
          </p>
          {subtitle && (
            <p className="text-[11px] font-mono tracking-[0.16em] uppercase text-[#A09C94]">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <img
      src={activeSrc}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={handleImageError}
      className={className}
    />
  );
}
