import type { SongRecord } from '../data/artistConfig';

const DEFAULT_TITLE = 'Jay Kumar Sablaniya | Official Music Artist Website';
const DEFAULT_DESCRIPTION =
  "Listen to Jay Kumar Sablaniya's latest songs, albums, music videos and explore all official music streaming platforms.";

function setMetaContent(
  selector: string,
  content: string,
  createAttr?: { attr: 'name' | 'property'; value: string }
) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el && createAttr) {
    el = document.createElement('meta');
    el.setAttribute(createAttr.attr, createAttr.value);
    document.head.appendChild(el);
  }
  if (el) {
    el.setAttribute('content', content);
  }
}

function removeMeta(selector: string) {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (el) {
    el.remove();
  }
}

function getSiteBasePrefix(): string {
  const path = window.location.pathname;
  const musicIndex = path.toLowerCase().indexOf('/music/');
  if (musicIndex !== -1) {
    return path.slice(0, musicIndex);
  }
  return path.replace(/\/(?:index\.html)?$/, '');
}

export function updateDocumentSeoForSong(song: SongRecord | null) {
  const canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  const dynamicSchemaId = 'dynamic-song-schema';
  const existingScript = document.getElementById(dynamicSchemaId);
  const basePrefix = getSiteBasePrefix();
  const rootUrl = `${window.location.origin}${basePrefix}/`;

  if (!song) {
    document.title = DEFAULT_TITLE;
    setMetaContent('meta[name="description"]', DEFAULT_DESCRIPTION);
    setMetaContent('meta[property="og:type"]', 'music.musician');
    setMetaContent('meta[property="og:title"]', DEFAULT_TITLE);
    setMetaContent('meta[property="og:description"]', DEFAULT_DESCRIPTION);
    setMetaContent('meta[property="og:url"]', rootUrl);
    setMetaContent('meta[name="twitter:title"]', DEFAULT_TITLE);
    setMetaContent('meta[name="twitter:description"]', DEFAULT_DESCRIPTION);
    removeMeta('meta[property="og:image"]');
    removeMeta('meta[name="twitter:image"]');
    if (canonicalEl) {
      canonicalEl.setAttribute('href', rootUrl);
    }
    if (existingScript) {
      existingScript.remove();
    }
    return;
  }

  const songTitle = `${song.title} — ${song.artist} | Official Song`;
  const songDesc = `Listen to "${song.title}" by ${song.artist} (Released ${song.displayReleaseDate}). ${song.description}`;
  const songUrl = `${window.location.origin}${basePrefix}/music/${song.slug}`;
  const absoluteArtwork = song.artwork
    ? new URL(song.artwork, window.location.href).href
    : undefined;

  document.title = songTitle;
  setMetaContent('meta[name="description"]', songDesc);
  setMetaContent(
    'meta[property="og:type"]',
    song.releaseType === 'Album' ? 'music.album' : 'music.song'
  );
  setMetaContent('meta[property="og:title"]', songTitle);
  setMetaContent('meta[property="og:description"]', songDesc);
  setMetaContent('meta[property="og:url"]', songUrl);
  setMetaContent('meta[name="twitter:title"]', songTitle);
  setMetaContent('meta[name="twitter:description"]', songDesc);

  if (absoluteArtwork) {
    setMetaContent('meta[property="og:image"]', absoluteArtwork, {
      attr: 'property',
      value: 'og:image',
    });
    setMetaContent('meta[name="twitter:image"]', absoluteArtwork, {
      attr: 'name',
      value: 'twitter:image',
    });
  } else {
    removeMeta('meta[property="og:image"]');
    removeMeta('meta[name="twitter:image"]');
  }

  if (canonicalEl) {
    canonicalEl.setAttribute('href', songUrl);
  }

  const sameAsLinks = Object.values(song.platforms).filter(
    (u): u is string => Boolean(u && u.trim().length > 0)
  );

  const schemaData = {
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
    ...(absoluteArtwork ? { image: absoluteArtwork } : {}),
    ...(sameAsLinks.length > 0 ? { sameAs: sameAsLinks } : {}),
  };

  let scriptEl = existingScript as HTMLScriptElement | null;
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = dynamicSchemaId;
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }
  scriptEl.textContent = JSON.stringify(schemaData);
}
