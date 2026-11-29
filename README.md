# Jay Kumar Sablaniya — Official Artist Website

Official public music artist website for **Jay Kumar Sablaniya** (Independent Indian Singer, Music Artist, Songwriter and Creator).  
Built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**—with zero backend dependencies, zero login gates, and automated deployment to **GitHub Pages**.

---

## Key Features

- **100% Public Access:** No login, signup, database, or API keys required.
- **Separate Artist Profile & Song Routing:**
  - `artistProfiles` powers the **Listen Everywhere** official profile cards.
  - `songs` powers **All My Released Songs**, the **Song Detail Modal**, and the **"WHERE WOULD YOU LIKE TO LISTEN?"** selector with individual track URLs.
- **Built-In Link Validation (`src/utils/linkValidation.ts`):**
  - Empty URLs (`""`) are automatically hidden.
  - Generic platform homepages (e.g. `spotify.com`, `youtube.com`, `music.apple.com`), search URLs, placeholders, and wrong-domain links are rejected so visitors never hit broken or misrouted links.
  - Duplicate URLs reused across different songs are flagged for correction.
- **Search, Filter & Newest-First Library:** Filter by `All Songs`, `Singles`, `Albums`, and `Music Videos`, search by title or genre, and open full song detail modals (`#song=<id>`).
- **SEO & GitHub Pages Ready:** Open Graph, Twitter Cards, Schema.org JSON-LD, `robots.txt`, `sitemap.xml`, and `.github/workflows/deploy.yml`.

---

## Quick Start (Local Development)

```bash
npm install
npm run dev
```

To create a production build locally:

```bash
npm run build
```

---

## How to Update Your Links (`src/data/artistConfig.ts`)

All artist profiles, songs, videos, social links, and contact details live in **`src/data/artistConfig.ts`**.

### 1. Add Verified Official Artist Profile Links (`artistProfiles`)
Replace `""` with your exact official artist profile URL (never a bare platform homepage):
```ts
{
  id: 'spotify',
  name: 'Spotify',
  url: 'https://open.spotify.com/artist/YOUR_OFFICIAL_ARTIST_ID',
  expectedFormatHint: 'https://open.spotify.com/artist/<ARTIST_ID>',
}
```
Leave any unavailable platform as `""` to keep it hidden automatically.

### 2. Add Individual Song Streaming URLs (`songs`)
Each song inside `releasedSongs` has its own `platforms` map:
```ts
{
  id: 'light-up-the-sky',
  title: 'Light Up The Sky',
  artist: 'Jay Kumar Sablaniya',
  releaseDate: '2026-08-18',
  displayReleaseDate: '18 August 2026',
  genre: 'Indian Independent / Pop',
  releaseType: 'Single',
  duration: '3:44',
  artwork: coverLightUpSkyImg,
  description: '...',
  youtubeEmbedId: '', // Optional 11-char YouTube Video ID
  platforms: {
    spotify: 'https://open.spotify.com/track/EXACT_TRACK_ID',
    youtube: 'https://www.youtube.com/watch?v=EXACT_VIDEO_ID',
    youtubeMusic: 'https://music.youtube.com/watch?v=EXACT_VIDEO_ID',
    appleMusic: 'https://music.apple.com/album/EXACT_ALBUM_ID?i=EXACT_TRACK_ID',
    jiosaavn: 'https://www.jiosaavn.com/song/EXACT_SONG_SLUG/EXACT_ID',
    amazonMusic: 'https://music.amazon.com/albums/EXACT_ALBUM_ID?trackAsin=EXACT_ASIN',
    soundcloud: 'https://soundcloud.com/YOUR_HANDLE/EXACT_TRACK',
  },
}
```
Only platforms with a valid, song-specific URL appear in the song card, **Song Detail Modal**, and **"WHERE WOULD YOU LIKE TO LISTEN?"** popup.

### 3. Update Artist Biography, Portrait, Videos, Socials & Emails
- **Biography:** Edit `artistConfig.artistBio` in `src/data/artistConfig.ts`.
- **Artist Portrait:** Place your image in `src/assets/images/`, import it at the top of `src/data/artistConfig.ts`, and assign it to `profileImage`.
- **Music Videos:** Set exact `https://www.youtube.com/watch?v=...` URLs (and optional 11-character `youtubeEmbedId`) in `artistConfig.musicVideos`.
- **Social Media & Emails:** Fill in exact URLs in `artistConfig.socialLinks` and real emails in `artistConfig.contactEmail`.

---

## Deploying to GitHub Pages (Public Repository)

1. Push to the `main` branch of your public GitHub repository.
2. In GitHub **Settings → Pages → Build and deployment → Source**, choose **GitHub Actions**.
3. `.github/workflows/deploy.yml` automatically builds `dist/` and deploys to `https://USERNAME.github.io/REPOSITORY/`.
4. Update the canonical URL in `index.html`, `public/sitemap.xml`, and `public/robots.txt`.
