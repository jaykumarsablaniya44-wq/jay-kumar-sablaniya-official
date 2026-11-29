/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ConnectSection } from './components/ConnectSection';
import { DiscographySection } from './components/DiscographySection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LatestReleaseSection } from './components/LatestReleaseSection';
import { Navbar } from './components/Navbar';
import { PlatformSelectorModal } from './components/PlatformSelectorModal';
import { PlatformsSection } from './components/PlatformsSection';
import { SongDetailModal } from './components/SongDetailModal';
import { VideosSection } from './components/VideosSection';
import { artistConfig, getPublishedSongs, type SongRecord } from './data/artistConfig';
import { updateDocumentSeoForSong } from './utils/seo';

function extractSongSlugFromLocation(): string | null {
  const pathMatch = window.location.pathname.match(/\/music\/([^/?#]+?)(?:\.html)?\/?$/i);
  if (pathMatch?.[1]) {
    return decodeURIComponent(pathMatch[1]);
  }
  const hash = window.location.hash;
  if (hash.startsWith('#song=')) {
    return decodeURIComponent(hash.slice('#song='.length));
  }
  return null;
}

function getSiteBasePath(): string {
  const path = window.location.pathname;
  const musicIndex = path.toLowerCase().indexOf('/music/');
  if (musicIndex !== -1) {
    return path.slice(0, musicIndex);
  }
  return path.replace(/\/(?:index\.html)?$/, '');
}

export default function App() {
  const [detailSong, setDetailSong] = useState<SongRecord | null>(null);
  const [selectorSong, setSelectorSong] = useState<SongRecord | null>(null);
  const siteBaseRef = useRef<string>(getSiteBasePath());

  // Sync URL (/music/<slug> or #song=<slug>) on initial load and browser back/forward
  useEffect(() => {
    const published = getPublishedSongs(artistConfig.songs);

    const syncFromUrl = () => {
      const slug = extractSongSlugFromLocation();
      if (!slug) {
        setDetailSong(null);
        return;
      }
      const match = published.find((s) => s.slug === slug || s.id === slug);
      setDetailSong(match ?? null);
    };

    syncFromUrl();
    window.addEventListener('popstate', syncFromUrl);
    window.addEventListener('hashchange', syncFromUrl);
    return () => {
      window.removeEventListener('popstate', syncFromUrl);
      window.removeEventListener('hashchange', syncFromUrl);
    };
  }, []);

  // Dynamically update page title, meta description, canonical URL, and Schema.org JSON-LD
  useEffect(() => {
    updateDocumentSeoForSong(detailSong);
  }, [detailSong]);

  const handleOpenSongDetail = (song: SongRecord) => {
    setDetailSong(song);
    const targetPath = `${siteBaseRef.current}/music/${song.slug}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ songSlug: song.slug }, '', targetPath);
    }
  };

  const handleCloseSongDetail = () => {
    setDetailSong(null);
    const rootPath = siteBaseRef.current ? `${siteBaseRef.current}/` : '/';
    if (window.location.pathname.includes('/music/') || window.location.hash.startsWith('#song=')) {
      window.history.pushState({}, '', `${rootPath}#music`);
    }
  };

  return (
    <div className="min-h-screen bg-[#060608] text-[#F7F5F0]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#D4AF37] focus:text-[#060608] focus:rounded-md focus:text-xs focus:font-semibold"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection onOpenSongDetail={handleOpenSongDetail} />
        <LatestReleaseSection
          onOpenSongDetail={handleOpenSongDetail}
          onOpenPlatformSelector={setSelectorSong}
        />
        <DiscographySection
          onOpenSongDetail={handleOpenSongDetail}
          onOpenPlatformSelector={setSelectorSong}
        />
        <PlatformsSection />
        <VideosSection />
        <AboutSection />
        <ConnectSection />
      </main>

      <Footer />

      {/* Individual Song Detail View (/music/<slug>) */}
      <SongDetailModal
        song={detailSong}
        onClose={handleCloseSongDetail}
        onOpenPlatformSelector={(song) => {
          handleCloseSongDetail();
          setSelectorSong(song);
        }}
      />

      {/* "LISTEN ON YOUR FAVORITE PLATFORM" Song Streaming Selector */}
      <PlatformSelectorModal
        song={selectorSong}
        onClose={() => setSelectorSong(null)}
      />
    </div>
  );
}
