import { APP_STORE_PROVIDER_TOKEN, APP_STORE_URL, GOLF_GPS_APP_STORE_ID, SITE_CAMPAIGN, smartAppBannerContent } from './campaigns';

export const APP_NAME = 'SundayStroke GPS & Scorecard';
export const OPERATOR = 'Ivkin Labs LLC';
export const SUPPORT_EMAIL = 'a@ivkin.dev';
export const SITE_URL = 'https://golfgps.ai';
export const BRAND_HOME_URL = 'https://sundaystroke.com';
export const APP_STORE_ID = GOLF_GPS_APP_STORE_ID;
export const APP_STORE_LISTING_URL = `https://apps.apple.com/app/id${APP_STORE_ID}`;
export const SMART_APP_BANNER: string = smartAppBannerContent(SITE_CAMPAIGN, APP_STORE_PROVIDER_TOKEN);
export const STORE_BADGE_PATH = '/badges/download-on-the-app-store.svg';
export const OG_IMAGE_PATH = '/og-image.png';
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
export const OG_IMAGE_ALT = 'SundayStroke GPS & Scorecard: live yardage to the pin on a satellite map of the hole.';
export const PRO_MONTHLY_USD = '$4.99';
export const PRO_ANNUAL_USD = '$29.99';
export const APPLE_STANDARD_EULA_URL = 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/';

export const STORE_CAMPAIGN_URL: string = APP_STORE_URL;

export function canonicalUrl(site: URL, pathname: string): string {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return new URL(path, site).href;
}
