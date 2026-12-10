export interface OfferLd {
  '@type': 'Offer';
  price: '0';
  priceCurrency: 'USD';
}

export interface OrganizationLd {
  '@type': 'Organization';
  name: string;
  email?: string;
  url?: string;
}

export interface SoftwareApplicationLd {
  '@context': 'https://schema.org';
  '@type': 'SoftwareApplication';
  name: string;
  operatingSystem: string;
  applicationCategory: 'SportsApplication';
  description: string;
  url: string;
  image: string;
  downloadUrl: string;
  installUrl: string;
  isAccessibleForFree: true;
  offers: OfferLd;
  author: OrganizationLd;
  publisher: OrganizationLd;
  sameAs: readonly string[];
}
