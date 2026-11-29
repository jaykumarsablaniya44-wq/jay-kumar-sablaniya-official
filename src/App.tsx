/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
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
import { artistConfig, type SongRecord } from './data/artistConfig';

export default function App() {
  const [detailSong, setDetailSong] = useState<SongRecord | null>(null);
  const [selectorSong, setSelectorSong] = useState<SongRecord | null>(null);

  // Support deep-linking directly to a song via #song=<song-id>
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#song=')) {
        const songId = decodeURIComponent(hash.slice('#song='.length));
        const match = artistConfig.songs.find((s) => s.id === songId);
        if (match) {
          setDetailSong(match);
        }
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const handleOpenSongDetail = (song: SongRecord) => {
    setDetailSong(song);
    if (window.location.hash !== `#song=${song.id}`) {
      window.history.replaceState(null, '', `#song=${song.id}`);
    }
  };

  const handleCloseSongDetail = () => {
    setDetailSong(null);
    if (window.location.hash.startsWith('#song=')) {
      window.history.replaceState(null, '', '#music');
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

      {/* Song Detail Modal */}
      <SongDetailModal
        song={detailSong}
        onClose={handleCloseSongDetail}
        onOpenPlatformSelector={(song) => {
          handleCloseSongDetail();
          setSelectorSong(song);
        }}
      />

      {/* "WHERE WOULD YOU LIKE TO LISTEN?" Platform Selector Modal */}
      <PlatformSelectorModal
        song={selectorSong}
        onClose={() => setSelectorSong(null)}
      />
    </div>
  );
}
