# Jay Kumar Sablaniya — Official Artist Website

Official public music artist website for **Jay Kumar Sablaniya** (Independent Indian Singer, Music Artist, Songwriter and Creator).  
Built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**—with zero backend dependencies, zero login gates, and automated deployment to **GitHub Pages**.

---

## Key Features

- **100% Public Access:** No login, signup, database, or API keys required.
- **Separate Artist Profile & Song Routing:**
  - `artistProfiles` powers the **Listen Everywhere** official profile cards.
  - `src/data/catalogData.ts` (re-exported via `src/data/artistConfig.ts`) holds all releases with `verificationStatus` (`'verified' | 'unverified'`) and `sourceUrls`. Only `'verified'` releases publish publicly.
  - Clicking a song opens **"LISTEN ON YOUR FAVORITE PLATFORM"** (`PlatformSelectorModal`) or the SEO-friendly song page (`/music/<slug>`, e.g. `/music/light-up-the-sky`).
- **Built-In Link Validation (`src/utils/linkValidation.ts`):**
  - Empty URLs (`""`) are automatically hidden.
  - Generic platform homepages (e.g. `spotify.com`, `youtube.com`, `music.apple.com`), search URLs, placeholders, and wrong-domain links are rejected so visitors never hit broken or misrouted links.
  - Duplicate URLs reused across different songs are flagged for correction.
- **Search, Filter & Newest-First Library:** Filter by `All Songs`, `Singles`, `Albums`, and `Music Videos`, search by title or genre, and open full song detail views (`/music/<slug>` or `#song=<slug>`).
- **SEO & GitHub Pages Ready:** Dynamic + build-time pre-rendered `/music/<slug>` HTML pages (`vite.config.ts`, `src/utils/seo.ts`), Open Graph, Twitter Cards, Schema.org `MusicGroup`/`MusicRecording` JSON-LD, `robots.txt`, `sitemap.xml`, and `.github/workflows/deploy.yml`.

---

## Quick Start (Local Development)

```bash
npm install
npm run dev
```

To create a production build locally (including static `/dist/music/<slug>` SEO pages):

```bash
npm run build
```

---

## How to Update Your Links (`src/data/artistConfig.ts` & `src/data/catalogData.ts`)

Artist profile links, social links, biography, and contact details live in **`src/data/artistConfig.ts`**, while the song catalog lives in **`src/data/catalogData.ts`**.

### 1. Add Verified Official Artist Profile Links (`artistProfiles`)
Replace `""` with your exact official artist profile URL (never a bare platform homepage):
```ts
{
  id: 'spotify',
  name: 'Spotify',
  url: 'https://open.spotify.com/artist/YOUR_OFFICIAL_ARTIST_ID',
  verificationStatus: 'verified',
  expectedFormatHint: 'https://open.spotify.com/artist/<ARTIST_ID>',
}
```
Leave any unavailable platform as `""` and `'unverified'` to keep it hidden automatically.

### 2. Add Individual Song Streaming URLs (`src/data/catalogData.ts`)
Each song inside `rawCatalogSongs` has its own `platforms` map, `slug`, `verificationStatus`, and `sourceUrls`:
```ts
{
  id: 'light-up-the-sky',
  slug: 'light-up-the-sky',
  title: 'Light Up The Sky',
  artist: 'Jay Kumar Sablaniya',
  releaseDate: '2026-08-18',
  displayReleaseDate: '18 August 2026',
  genre: 'Pop / Indian Independent',
  releaseType: 'Single',
  artwork: 'https://...',
  fallbackArtworkKey: 'lightUpSky',
  description: '...',
  platforms: {
    spotify: 'https://open.spotify.com/track/EXACT_TRACK_ID',
    youtube: 'https://www.youtube.com/watch?v=EXACT_VIDEO_ID',
    youtubeMusic: 'https://music.youtube.com/watch?v=EXACT_VIDEO_ID',
    appleMusic: 'https://music.apple.com/album/EXACT_ALBUM_ID?i=EXACT_TRACK_ID',
    jiosaavn: 'https://www.jiosaavn.com/album/EXACT_ALBUM_SLUG/EXACT_ID',
    amazonMusic: 'https://music.amazon.com/albums/EXACT_ALBUM_ID?trackAsin=EXACT_ASIN',
    audiomack: 'https://audiomack.com/YOUR_HANDLE/song/EXACT_SONG',
  },
  verificationStatus: 'verified',
  sourceUrls: ['https://open.spotify.com/track/EXACT_TRACK_ID'],
}
```
Only `'verified'` songs and valid, song-specific URLs appear in **All My Released Songs**, the **Song Page**, and **"LISTEN ON YOUR FAVORITE PLATFORM"**.

### 3. Update Artist Biography, Portrait, Videos, Socials & Emails
- **Biography:** Edit `artistConfig.artistBio` in `src/data/artistConfig.ts`.
- **Artist Portrait:** Place your image in `src/assets/images/`, import it at the top of `src/data/artistConfig.ts`, and assign it to `profileImage`.
- **Music Videos:** Set exact `https://www.youtube.com/watch?v=...` URLs (and optional 11-character `youtubeEmbedId`) in `artistConfig.musicVideos`.
- **Social Media & Emails:** Fill in exact URLs in `artistConfig.socialLinks` and real emails in `artistConfig.contactEmail`.

---

## Deploying to GitHub Pages (Public Repository)

1. Push to the `main` branch of your public GitHub repository (`jaykumarsablaniya44-wq/jay-kumar-sablaniya-official`).
2. In GitHub **Settings → Pages → Build and deployment → Source**, choose **GitHub Actions**.
3. `.github/workflows/deploy.yml` builds `dist/` with `VITE_BASE_PATH: /jay-kumar-sablaniya-official/` and deploys to `https://jaykumarsablaniya44-wq.github.io/jay-kumar-sablaniya-official/`.
4. Canonical URLs in `index.html`, `public/sitemap.xml`, and `public/robots.txt` are pre-configured for `https://jaykumarsablaniya44-wq.github.io/jay-kumar-sablaniya-official/`.
