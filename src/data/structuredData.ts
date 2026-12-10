import type { SoftwareApplicationLd } from '../types/structuredData';
import {
  APP_NAME,
  APP_STORE_LISTING_URL,
  BRAND_HOME_URL,
  OG_IMAGE_PATH,
  OPERATOR,
  SUPPORT_EMAIL,
} from './site';

const DESCRIPTION =
  'SundayStroke GPS & Scorecard shows live yardage on a satellite map of each hole and keeps a scorecard on iPhone and iPad. Free to download from the App Store, with an optional Golf GPS Pro subscription.';

export function softwareApplicationLd(site: URL): SoftwareApplicationLd {
  const home = new URL('/', site).href;
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: APP_NAME,
    operatingSystem: 'iOS',
    applicationCategory: 'SportsApplication',
    description: DESCRIPTION,
    url: home,
    image: new URL(OG_IMAGE_PATH, site).href,
    downloadUrl: APP_STORE_LISTING_URL,
    installUrl: APP_STORE_LISTING_URL,
    isAccessibleForFree: true,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    author: {
      '@type': 'Organization',
      name: OPERATOR,
      email: SUPPORT_EMAIL,
    },
    publisher: {
      '@type': 'Organization',
      name: OPERATOR,
      url: BRAND_HOME_URL,
    },
    sameAs: [BRAND_HOME_URL],
  };
}

export function jsonLdScript(data: SoftwareApplicationLd): string {
  return JSON.stringify(data).replaceAll('<', '\\u003c');
}
