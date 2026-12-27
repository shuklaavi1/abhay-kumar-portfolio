import { whatsappUrl } from '../lib/whatsapp';

interface Props { className?: string; onClick?: () => void; }

export default function WhatsAppLink({ className = 'button', onClick }: Props) {
  return <a className={className} href={whatsappUrl ?? '#contact'}
    target={whatsappUrl ? '_blank' : undefined} rel={whatsappUrl ? 'noopener noreferrer' : undefined}
    onClick={onClick}>{whatsappUrl ? 'Book a consultation' : 'Consultation enquiries'}</a>;
}
