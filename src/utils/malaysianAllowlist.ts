export const ALLOWED_MALAYSIAN_NEWS_DOMAINS = [
  'thestar.com.my',
  'nst.com.my',
  'malaymail.com',
  'freemalaysiatoday.com',
  'malaysiakini.com',
  'thesun.my',
  'thevibes.com',
  'scoop.my',
  'malaysianow.com',
  'twentytwo13.my',
  'bernama.com',
  'bharian.com.my',
  'hmetro.com.my',
  'sinarharian.com.my',
  'utusan.com.my',
  'kosmo.com.my',
  'astroawani.com',
  'buletintv3.my',
  'berita.rtm.gov.my',
  'malaysiagazette.com',
  'mstar.com.my',
  'chinapress.com.my',
  'sinchew.com.my',
  'orientaldaily.com.my',
  'enanyang.my',
  'kwongwah.com.my',
  'guangming.com.my',
  'makkalosai.com.my',
  'nanban.com.my',
  'tamilmalar.my',
  'varnam.my',
  'theborneopost.com',
  'utusanborneo.com.my',
  'dailyexpress.com.my',
  'seehua.com',
  'overseaschinesedailynews.com.my',
  'sarawaktribune.com',
  'dayakdaily.com',
  'therakyatpost.com',
  'worldofbuzz.com',
  'weirdkaya.com',
  'ohbulan.com',
  'lobakmerah.com',
  'siakapkeli.my',
  'hype.my',
  'juiceonline.com',
  'theedgemalaysia.com',
  'themalaysianreserve.com',
  'focusmalaysia.my',
  'fintechnews.my',
  'lowyat.net',
  'soyacincau.com',
  'amanz.my',
  'technave.com',
  'paultan.org',
  'codeblue.galencentre.org',
] as const;

export const SAYS_DOMAIN = 'says.com';

function normalizeHost(rawHost: string): string {
  return rawHost
    .trim()
    .toLowerCase()
    .replace(/:\d+$/, '')
    .replace(/^www\./, '');
}

export function extractHttpHostname(urlString: string): string | null {
  const trimmed = urlString.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    const host = normalizeHost(parsed.hostname);
    return host || null;
  } catch {
    return null;
  }
}

export function matchAllowedMalaysianDomainName(
  domainOrHost: string
): string | null {
  const host = normalizeHost(domainOrHost);
  if (!host) return null;

  for (const allowed of ALLOWED_MALAYSIAN_NEWS_DOMAINS) {
    if (host === allowed || host.endsWith(`.${allowed}`)) {
      return allowed;
    }
  }
  return null;
}

export function matchAllowedMalaysianDomain(urlString: string): string | null {
  const host = extractHttpHostname(urlString);
  if (!host) return null;
  return matchAllowedMalaysianDomainName(host);
}

export function isAllowedMalaysianNewsUrl(urlString: string): boolean {
  return matchAllowedMalaysianDomain(urlString) !== null;
}

export function isAllowedMalaysianNewsDomain(domainOrHost: string): boolean {
  return matchAllowedMalaysianDomainName(domainOrHost) !== null;
}

export function isSaysDomainName(domainOrHost: string): boolean {
  const host = normalizeHost(domainOrHost);
  if (!host) return false;
  return host === SAYS_DOMAIN || host.endsWith(`.${SAYS_DOMAIN}`);
}

export function isSaysUrl(urlString: string): boolean {
  const host = extractHttpHostname(urlString);
  if (!host) return false;
  return isSaysDomainName(host);
}

export function filterAllowedUrls(urls: string[]): string[] {
  return urls.filter((url) => isAllowedMalaysianNewsUrl(url));
}
