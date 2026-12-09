import { buildSportiumUrl } from './sportium-url';

describe('buildSportiumUrl', () => {
  it('always adds hideHeader and hideFooter', () => {
    expect(buildSportiumUrl('/casino')).toBe('https://www.sportium.es/casino?hideHeader=1&hideFooter=1');
  });

  it('keeps existing query params', () => {
    const url = new URL(buildSportiumUrl('/casino?a=b'));
    expect(url.searchParams.get('a')).toBe('b');
    expect(url.searchParams.get('hideHeader')).toBe('1');
    expect(url.searchParams.get('hideFooter')).toBe('1');
  });
});
