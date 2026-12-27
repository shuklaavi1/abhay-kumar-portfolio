import { profile } from '../content/profile';
import WhatsAppLink from './WhatsAppLink';

export default function Footer() {
  return <footer className="footer"><div className="container">
    <div className="footer-heading"><p className="eyebrow">LET'S CONNECT</p><h2>Good work starts<br />with a conversation.</h2></div>
    <div className="footer-main">
      <div className="footer-identity"><a className="wordmark" href="#home">{profile.logo}</a><p>{profile.role}<br />{profile.region}</p></div>
      <div className="footer-contact"><span className="footer-label">DIRECT CONTACT</span><a className="footer-phone" href="tel:+916386417839">+91 63864 17839</a><p>For grassland restoration, wildlife research and consultation enquiries.</p><WhatsAppLink className="button footer-button" /></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} {profile.name}</span><span>{profile.footer.line}</span><a href="#home">Back to the top ↑</a></div>
  </div></footer>;
}
