import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {rawCatalogSongs} from './src/data/catalogData';

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function replaceTagAttribute(
  html: string,
  tagRegex: RegExp,
  newValue: string
): string {
  return html.replace(tagRegex, (match, prefix, _oldVal, suffix) => {
    return `${prefix}${escapeHtmlAttr(newValue)}${suffix}`;
  });
}

export default defineConfig(() => {
  return {
    base: process.env.VITE_BASE_PATH || './',
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      {
        name: 'generate-song-seo-pages',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const indexHtmlPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(indexHtmlPath)) {
            return;
          }

          const templateHtml = fs.readFileSync(indexHtmlPath, 'utf-8');
          const canonicalMatch = templateHtml.match(
            /<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i
          );
          const siteRootUrl = (
            canonicalMatch?.[1] ||
            'https://jaykumarsablaniya44-wq.github.io/jay-kumar-sablaniya-official/'
          ).replace(/\/+$/, '');

          const verifiedSongs = rawCatalogSongs.filter(
            (song) => song.verificationStatus === 'verified'
          );

          for (const song of verifiedSongs) {
            const songTitle = `${song.title} — ${song.artist} | Official Song`;
            const songDesc = `Listen to "${song.title}" by ${song.artist} (Released ${song.displayReleaseDate}). ${song.description}`;
            const songUrl = `${siteRootUrl}/music/${song.slug}`;
            const ogType = song.releaseType === 'Album' ? 'music.album' : 'music.song';
            const sameAsLinks = Object.values(song.platforms).filter(
              (u): u is string => Boolean(u && u.trim().length > 0)
            );
            const remoteArtwork =
              song.artwork && /^https?:\/\//i.test(song.artwork) ? song.artwork : undefined;

            const songSchema = {
              '@context': 'https://schema.org',
              '@type': song.releaseType === 'Album' ? 'MusicAlbum' : 'MusicRecording',
              name: song.title,
              url: songUrl,
              datePublished: song.releaseDate,
              genre: song.genre || 'Indian Independent',
              description: song.description,
              byArtist: {
                '@type': 'MusicGroup',
                name: song.artist,
              },
              ...(remoteArtwork ? {image: remoteArtwork} : {}),
              ...(sameAsLinks.length > 0 ? {sameAs: sameAsLinks} : {}),
            };

            let songHtml = templateHtml;
            songHtml = songHtml.replace(
              /<title>[\s\S]*?<\/title>/i,
              () => `<title>${escapeHtmlText(songTitle)}</title>`
            );
            songHtml = replaceTagAttribute(
              songHtml,
              /(<meta\b[^>]*\bname=["']description["'][^>]*\bcontent=["'])([^"']*)(["'][^>]*>)/i,
              songDesc
            );
            songHtml = replaceTagAttribute(
              songHtml,
              /(<link\b[^>]*\brel=["']canonical["'][^>]*\bhref=["'])([^"']*)(["'][^>]*>)/i,
              songUrl
            );
            songHtml = replaceTagAttribute(
              songHtml,
              /(<meta\b[^>]*\bproperty=["']og:type["'][^>]*\bcontent=["'])([^"']*)(["'][^>]*>)/i,
              ogType
            );
            songHtml = replaceTagAttribute(
              songHtml,
              /(<meta\b[^>]*\bproperty=["']og:title["'][^>]*\bcontent=["'])([^"']*)(["'][^>]*>)/i,
              songTitle
            );
            songHtml = replaceTagAttribute(
              songHtml,
              /(<meta\b[^>]*\bproperty=["']og:description["'][^>]*\bcontent=["'])([^"']*)(["'][^>]*>)/i,
              songDesc
            );
            songHtml = replaceTagAttribute(
              songHtml,
              /(<meta\b[^>]*\bproperty=["']og:url["'][^>]*\bcontent=["'])([^"']*)(["'][^>]*>)/i,
              songUrl
            );
            songHtml = replaceTagAttribute(
              songHtml,
              /(<meta\b[^>]*\bname=["']twitter:title["'][^>]*\bcontent=["'])([^"']*)(["'][^>]*>)/i,
              songTitle
            );
            songHtml = replaceTagAttribute(
              songHtml,
              /(<meta\b[^>]*\bname=["']twitter:description["'][^>]*\bcontent=["'])([^"']*)(["'][^>]*>)/i,
              songDesc
            );

            const extraHeadTags: string[] = [];
            if (remoteArtwork) {
              extraHeadTags.push(
                `<meta property="og:image" content="${escapeHtmlAttr(remoteArtwork)}" />`,
                `<meta name="twitter:image" content="${escapeHtmlAttr(remoteArtwork)}" />`
              );
            }
            const safeJsonLd = JSON.stringify(songSchema).replace(/</g, '\\u003c');
            extraHeadTags.push(
              `<script id="dynamic-song-schema" type="application/ld+json">${safeJsonLd}</script>`
            );

            songHtml = songHtml.replace(
              /<\/head>/i,
              () => `    ${extraHeadTags.join('\n    ')}\n  </head>`
            );

            // 1. Emit /dist/music/<slug>.html (depth 1: relative "./" -> "../")
            const flatHtml = songHtml.replace(
              /((?:src|href)=["'])\.\/+/gi,
              (_m, prefix) => `${prefix}../`
            );
            const musicDir = path.join(distDir, 'music');
            fs.mkdirSync(musicDir, {recursive: true});
            fs.writeFileSync(path.join(musicDir, `${song.slug}.html`), flatHtml, 'utf-8');

            // 2. Emit /dist/music/<slug>/index.html (depth 2: relative "./" -> "../../")
            const nestedHtml = songHtml.replace(
              /((?:src|href)=["'])\.\/+/gi,
              (_m, prefix) => `${prefix}../../`
            );
            const songDir = path.join(musicDir, song.slug);
            fs.mkdirSync(songDir, {recursive: true});
            fs.writeFileSync(path.join(songDir, 'index.html'), nestedHtml, 'utf-8');
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
