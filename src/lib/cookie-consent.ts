export const COOKIE_CONSENT_VERSION = 1;
export const COOKIE_CONSENT_COOKIE_NAME = 'kayo_cookie_consent';
export const COOKIE_CONSENT_STORAGE_KEY = 'kayo_cookie_consent';
export const COOKIE_CONSENT_CHANGED_EVENT = 'kayo-cookie-consent-changed';

export type OptionalCookieCategory = 'preferences' | 'analytics' | 'marketing';

export interface CookieConsent {
  version: number;
  updatedAt: string;
  necessary: true;
  preferences: boolean;
  analytics: boolean;
  marketing: boolean;
}

const optionalCategories: OptionalCookieCategory[] = ['preferences', 'analytics', 'marketing'];

export const createCookieConsent = (overrides: Partial<Pick<CookieConsent, OptionalCookieCategory>> = {}): CookieConsent => ({
  version: COOKIE_CONSENT_VERSION,
  updatedAt: new Date().toISOString(),
  necessary: true,
  preferences: overrides.preferences ?? false,
  analytics: overrides.analytics ?? false,
  marketing: overrides.marketing ?? false,
});

export const isCookieConsent = (value: unknown): value is CookieConsent => {
  if (!value || typeof value !== 'object') return false;

  const consent = value as Partial<CookieConsent>;
  return consent.version === COOKIE_CONSENT_VERSION
    && consent.necessary === true
    && typeof consent.updatedAt === 'string'
    && optionalCategories.every((category) => typeof consent[category] === 'boolean');
};

export const parseCookieConsent = (value: string | null | undefined): CookieConsent | null => {
  if (!value) return null;

  try {
    const parsed: unknown = JSON.parse(value);
    return isCookieConsent(parsed) ? parsed : null;
  } catch {
    return null;
  }
};

const getCookieValue = (name: string): string | null => {
  if (typeof document === 'undefined') return null;

  const prefix = `${encodeURIComponent(name)}=`;
  const cookie = document.cookie.split('; ').find((item) => item.startsWith(prefix));
  if (!cookie) return null;

  try {
    return decodeURIComponent(cookie.slice(prefix.length));
  } catch {
    return null;
  }
};

export const getCookieConsent = (): CookieConsent | null => {
  const cookieConsent = parseCookieConsent(getCookieValue(COOKIE_CONSENT_COOKIE_NAME));
  if (cookieConsent) return cookieConsent;

  if (typeof window === 'undefined') return null;

  try {
    return parseCookieConsent(window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY));
  } catch {
    return null;
  }
};

export const saveCookieConsent = (consent: CookieConsent): void => {
  if (typeof document === 'undefined') return;

  const serialized = JSON.stringify(consent);
  const oneYear = 60 * 60 * 24 * 365;
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${encodeURIComponent(COOKIE_CONSENT_COOKIE_NAME)}=${encodeURIComponent(serialized)}; Max-Age=${oneYear}; Path=/; SameSite=Lax${secure}`;

  try {
    window.localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, serialized);
  } catch {
    // O cookie continua sendo a fonte principal caso o armazenamento local esteja indisponível.
  }

  window.dispatchEvent(new CustomEvent<CookieConsent>(COOKIE_CONSENT_CHANGED_EVENT, { detail: consent }));
};

export const hasCookieConsent = (category: 'necessary' | OptionalCookieCategory): boolean => {
  if (category === 'necessary') return true;
  return getCookieConsent()?.[category] === true;
};
