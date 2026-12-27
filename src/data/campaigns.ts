import type { GolfGpsSiteCampaign } from '../types/campaign';

export const APP_STORE_PROVIDER_TOKEN: string = '128684569';
export const GOLF_GPS_APP_STORE_ID: string = '6762449303';
export const SITE_CAMPAIGN: GolfGpsSiteCampaign = 'web-gps-site';

function campaignParams(campaign: GolfGpsSiteCampaign, providerToken: string): URLSearchParams {
  if (!/^\d+$/.test(providerToken)) throw new Error(`App Store provider token must be digits, got "${providerToken}"`);
  return new URLSearchParams({ pt: providerToken, ct: campaign });
}

export function appStoreUrl(campaign: GolfGpsSiteCampaign, providerToken: string): string {
  const params = campaignParams(campaign, providerToken);
  params.set('mt', '8');
  return `https://apps.apple.com/app/apple-store/id${GOLF_GPS_APP_STORE_ID}?${params.toString()}`;
}

export function smartAppBannerContent(campaign: GolfGpsSiteCampaign, providerToken: string): string {
  return `app-id=${GOLF_GPS_APP_STORE_ID}, affiliate-data=${campaignParams(campaign, providerToken).toString()}`;
}

export const APP_STORE_URL: string = appStoreUrl(SITE_CAMPAIGN, APP_STORE_PROVIDER_TOKEN);
