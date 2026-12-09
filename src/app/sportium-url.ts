const SPORTIUM_ORIGIN = 'https://www.sportium.es';

export function buildSportiumUrl(path: string): string {
  const url = new URL(path, SPORTIUM_ORIGIN);
  url.searchParams.set('hideHeader', '1');
  url.searchParams.set('hideFooter', '1');
  return url.toString();
}
