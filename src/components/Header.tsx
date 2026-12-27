import { useEffect, useRef, useState } from 'react';
import WhatsAppLink from './WhatsAppLink';

const links = ['Home', 'About', 'Journey', 'Fieldwork', 'Research', 'Gallery', 'Contact'];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: '-15% 0px -65% 0px' });
    for (const name of links) {
      const section = document.getElementById(name.toLowerCase());
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector<HTMLAnchorElement>('a')?.focus();
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); toggle.current?.focus(); }
    };
    const resize = () => { if (window.matchMedia('(min-width: 1180px)').matches) setOpen(false); };
    document.addEventListener('keydown', close);
    window.addEventListener('resize', resize);
    return () => { document.removeEventListener('keydown', close); window.removeEventListener('resize', resize); };
  }, [open]);

  const select = (id: string) => {
    setOpen(false); setActive(id);
    // Move focus to the destination after closing the disclosure.
    requestAnimationFrame(() => document.getElementById(id)?.focus({ preventScroll: true }));
  };

  return <header className="site-header">
    <div className="header-inner">
      <a href="#home" className="wordmark" aria-label="Abhay Kumar, home" onClick={() => select('home')}>Abhay Kumar.</a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map(label => <a key={label} href={`#${label.toLowerCase()}`} aria-current={active === label.toLowerCase() ? 'location' : undefined}>{label}</a>)}
      </nav>
      <WhatsAppLink className="button button-small desktop-consultation" />
      <button className="menu-toggle" type="button" ref={toggle} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Menu'} <span className={`menu-icon ${open ? 'is-open' : ''}`} aria-hidden="true"><i /><i /></span>
      </button>
    </div>
    <nav ref={panel} className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation" hidden={!open}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget) && event.relatedTarget !== toggle.current) setOpen(false); }}>
      {links.map(label => <a key={label} href={`#${label.toLowerCase()}`} aria-current={active === label.toLowerCase() ? 'location' : undefined} onClick={() => select(label.toLowerCase())}>{label}</a>)}
      <WhatsAppLink className="button button-small" onClick={() => select('contact')} />
    </nav>
  </header>;
}
