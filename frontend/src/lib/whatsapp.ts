const DEFAULT_WHATSAPP_NUMBER = '8301067734';

/**
 * Normalizes a phone/WhatsApp number for wa.me URLs (defaults to India +91 if 10 digits).
 */
export const formatWhatsAppDigits = (rawNumber?: string): string => {
  const digits = (rawNumber || DEFAULT_WHATSAPP_NUMBER).replace(/\D/g, '');
  if (digits.length === 10) {
    return `91${digits}`;
  }
  return digits;
};

export const buildGeneralWhatsAppUrl = (
  whatsappNumber?: string,
  customMessage = 'Hello, I would like to inquire about international job vacancies.'
): string => {
  const phone = formatWhatsAppDigits(whatsappNumber);
  return `https://wa.me/${phone}?text=${encodeURIComponent(customMessage)}`;
};

export const buildJobWhatsAppApplyUrl = ({
  whatsappNumber,
  jobTitle,
  countryName,
  jobUrl,
}: {
  whatsappNumber?: string;
  jobTitle: string;
  countryName: string;
  jobUrl?: string;
}): string => {
  const phone = formatWhatsAppDigits(whatsappNumber);
  const urlSuffix = jobUrl ? `\nJob Link: ${jobUrl}` : '';
  const message = `Hello, I am interested in applying for the ${jobTitle} vacancy in ${countryName}. Please share the application details.${urlSuffix}`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
};

export const buildJobWhatsAppShareUrl = ({
  jobTitle,
  countryName,
  jobUrl,
}: {
  jobTitle: string;
  countryName: string;
  jobUrl: string;
}): string => {
  const message = `Check out this overseas job opportunity: ${jobTitle} in ${countryName}\n${jobUrl}`;
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
};

