import type { Address } from '../types/user';

export const formatAddress = (address: Address): string => {
  if (!address) return 'N/A';
  return `${address.street}, ${address.suite}, ${address.city} (${address.zipcode})`;
};

export const formatWebsite = (website: string): string => {
  if (!website) return '';
  if (website.startsWith('http://') || website.startsWith('https://')) {
    return website;
  }
  return `https://${website}`;
};
