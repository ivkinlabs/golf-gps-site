import type { SiteAnalyticsConfig } from '../types/siteAnalytics';
import { GOLF_GPS_APP_STORE_ID } from './campaigns';
import { SITE_ANALYTICS_TOKEN } from './measurement';
import { SITE_URL } from './site';

export const SITE_ANALYTICS: SiteAnalyticsConfig = {
  token: SITE_ANALYTICS_TOKEN,
  siteUrl: SITE_URL,
  appNames: { [GOLF_GPS_APP_STORE_ID]: 'golf_gps' },
};
