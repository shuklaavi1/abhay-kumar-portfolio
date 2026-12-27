import { describe, expect, it } from 'vitest';
import { createWhatsAppUrl, DEFAULT_MESSAGE } from '../src/lib/whatsapp';

describe('WhatsApp consent and URL encoding', () => {
  it.each([undefined, '', 'false', 'TRUE'])('requires explicit public approval: %s', approved => {
    expect(createWhatsAppUrl('919876543210', approved)).toBeNull();
  });
  it.each([undefined, '', '+919876543210', '91 9876543210', '123', '1234567890123456', '00000000', 'javascript:alert(1)'])('rejects invalid digits: %s', phone => {
    expect(createWhatsAppUrl(phone, 'true')).toBeNull();
  });
  it('encodes the exact editable enquiry without sending it', () => {
    const result = createWhatsAppUrl(' 919876543210 ', 'true');
    expect(result).toBe(`https://wa.me/919876543210?text=${encodeURIComponent(DEFAULT_MESSAGE)}`);
    expect(new URL(result!).searchParams.get('text')).toBe(DEFAULT_MESSAGE);
  });
  it('safely encodes punctuation, unicode, ampersands and newlines', () => {
    const message = 'Hello & welcome?\nHabitat / संरक्षण';
    expect(new URL(createWhatsAppUrl('919876543210', 'true', message)!).searchParams.get('text')).toBe(message);
  });
});
