import { describe, expect, it } from 'vitest';
import { APP_STORE_URL, appStoreUrl, smartAppBannerContent } from './campaigns';

describe('App Store campaign', () => {
  it('tags every store link with the provider and the site campaign', () => {
    expect(APP_STORE_URL).toBe('https://apps.apple.com/app/apple-store/id6762449303?pt=128684569&ct=web-gps-site&mt=8');
  });

  it('tags the Smart App Banner with the same campaign', () => {
    expect(smartAppBannerContent('web-gps-site', '123456')).toBe('app-id=6762449303, affiliate-data=pt=123456&ct=web-gps-site');
  });

  it('refuses a missing provider token, because Apple drops the campaign without it', () => {
    expect(() => appStoreUrl('web-gps-site', '')).toThrow('must be digits');
  });
});
