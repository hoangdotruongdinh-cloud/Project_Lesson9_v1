export function isValidUrl(url: string | null | undefined): boolean {
  if (!url) return false;
  if (url.startsWith('chrome://') || url.startsWith('edge://')) return false;
  
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}
