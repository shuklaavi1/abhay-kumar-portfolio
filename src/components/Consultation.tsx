import { consultation } from '../content/profile';
import { whatsappUrl } from '../lib/whatsapp';
import SectionHeading from './SectionHeading';
import WhatsAppLink from './WhatsAppLink';

export default function Consultation() {
  return <section id="contact" tabIndex={-1} className="section section-soft" aria-label="Consultation enquiries">
    <div className="container contact-grid">
      <div><SectionHeading label={consultation.label}>{consultation.heading}</SectionHeading>
        <p className="body-copy">{consultation.description}</p>
        {whatsappUrl ? <div className="contact-action"><WhatsAppLink /><p className="contact-direct">Call directly: <a href="tel:+916386417839">+91 63864 17839</a></p><p className="contact-note">{consultation.enquiryNote} WhatsApp opens with an editable draft; you choose whether to send it.</p></div> : <p className="contact-status" role="status">{consultation.unavailable}</p>}
      </div>
      <div><p className="eyebrow">Areas of conversation</p><ul className="contact-topics">{consultation.categories.map(topic => <li key={topic}>{topic}</li>)}</ul></div>
    </div>
  </section>;
}
