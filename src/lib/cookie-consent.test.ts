import { describe, expect, it } from 'vitest';
import { COOKIE_CONSENT_VERSION, createCookieConsent, hasCookieConsent, isCookieConsent, parseCookieConsent } from './cookie-consent';

describe('cookie consent', () => {
  it('inicia categorias opcionais desativadas', () => {
    const consent = createCookieConsent();
    expect(consent).toMatchObject({ necessary: true, preferences: false, analytics: false, marketing: false });
  });

  it('aceita apenas o formato de consentimento da versão atual', () => {
    const consent = createCookieConsent({ analytics: true });
    expect(isCookieConsent(consent)).toBe(true);
    expect(parseCookieConsent(JSON.stringify(consent))).toEqual(consent);
    expect(parseCookieConsent(JSON.stringify({ ...consent, version: COOKIE_CONSENT_VERSION + 1 }))).toBeNull();
    expect(parseCookieConsent('valor-inválido')).toBeNull();
  });

  it('mantém cookies necessários disponíveis sem consentimento opcional', () => {
    expect(hasCookieConsent('necessary')).toBe(true);
  });
});
