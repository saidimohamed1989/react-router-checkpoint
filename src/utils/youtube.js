export function normalizeYouTube(url) {
  if (!url) return '';
  try {
    const trimmed = url.trim();
    // If already embed, return as-is
    if (trimmed.includes('/embed/')) return trimmed;

    // youtu.be short links
    const shortMatch = trimmed.match(/youtu\.be\/([-_A-Za-z0-9]+)/);
    if (shortMatch) return `https://www.youtube.com/embed/${shortMatch[1]}`;

    // watch?v=ID or v=ID in query
    const watchMatch = trimmed.match(/[?&]v=([-_A-Za-z0-9]+)/);
    if (watchMatch) return `https://www.youtube.com/embed/${watchMatch[1]}`;

    // full URL contains v/ID
    const vSlashMatch = trimmed.match(/youtube\.com\/v\/([-_A-Za-z0-9]+)/);
    if (vSlashMatch) return `https://www.youtube.com/embed/${vSlashMatch[1]}`;

    // If URL already looks like a youtube url with last path segment as ID
    const pathIdMatch = trimmed.match(/youtube\.com\/.*\/([-_A-Za-z0-9]+)$/);
    if (pathIdMatch) return `https://www.youtube.com/embed/${pathIdMatch[1]}`;

    // If none match, return original; caller can decide what to do
    return trimmed;
  } catch (err) {
    return url;
  }
}
