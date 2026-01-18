
import { Country } from './types';

export const COUNTRIES: Country[] = [
  { name: 'United States', code: 'US', dialCode: '1', flag: '🇺🇸' },
  { name: 'United Kingdom', code: 'GB', dialCode: '44', flag: '🇬🇧' },
  { name: 'India', code: 'IN', dialCode: '91', flag: '🇮🇳' },
  { name: 'Australia', code: 'AU', dialCode: '61', flag: '🇦🇺' },
  { name: 'Canada', code: 'CA', dialCode: '1', flag: '🇨🇦' },
  { name: 'Germany', code: 'DE', dialCode: '49', flag: '🇩🇪' },
  { name: 'France', code: 'FR', dialCode: '33', flag: '🇫🇷' },
  { name: 'Brazil', code: 'BR', dialCode: '55', flag: '🇧🇷' },
  { name: 'Mexico', code: 'MX', dialCode: '52', flag: '🇲🇽' },
  { name: 'Spain', code: 'ES', dialCode: '34', flag: '🇪🇸' },
  { name: 'Italy', code: 'IT', dialCode: '39', flag: '🇮🇹' },
  { name: 'Netherlands', code: 'NL', dialCode: '31', flag: '🇳🇱' },
  { name: 'Singapore', code: 'SG', dialCode: '65', flag: '🇸🇬' },
  { name: 'United Arab Emirates', code: 'AE', dialCode: '971', flag: '🇦🇪' },
  { name: 'Saudi Arabia', code: 'SA', dialCode: '966', flag: '🇸🇦' },
  { name: 'South Africa', code: 'ZA', dialCode: '27', flag: '🇿🇦' },
  { name: 'Nigeria', code: 'NG', dialCode: '234', flag: '🇳🇬' },
  { name: 'Pakistan', code: 'PK', dialCode: '92', flag: '🇵🇰' },
  { name: 'Indonesia', code: 'ID', dialCode: '62', flag: '🇮🇩' },
  { name: 'Malaysia', code: 'MY', dialCode: '60', flag: '🇲🇾' },
  { name: 'Turkey', code: 'TR', dialCode: '90', flag: '🇹🇷' },
  { name: 'Vietnam', code: 'VN', dialCode: '84', flag: '🇻🇳' },
  { name: 'Thailand', code: 'TH', dialCode: '66', flag: '🇹🇭' },
  { name: 'Philippines', code: 'PH', dialCode: '63', flag: '🇵🇭' },
].sort((a, b) => a.name.localeCompare(b.name));

export const WHATSAPP_GREEN = '#25D366';
export const WHATSAPP_DARK_GREEN = '#128C7E';
