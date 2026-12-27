import { consultation } from '../content/profile';

export const DEFAULT_MESSAGE = consultation.defaultMessage;

export function createWhatsAppUrl(phone: string | undefined, approved: string | undefined, message: string = DEFAULT_MESSAGE): string | null {
  const digits = phone?.trim();
  return approved === 'true' && digits && /^[1-9]\d{7,14}$/.test(digits)
    ? `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
    : null;
}

export const whatsappUrl = createWhatsAppUrl(import.meta.env.VITE_WHATSAPP_NUMBER, import.meta.env.VITE_PUBLIC_CONTACT_APPROVED);
