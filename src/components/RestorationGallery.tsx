import { useEffect, useState } from 'react';
import SectionHeading from './SectionHeading';
import { profile } from '../content/profile';

const afterViews = [
  { src: '/images/restoration-after-1.jpg', alt: 'Aerial view of grassland with water-holding earthworks' },
  { src: '/images/restoration-after-2.jpg', alt: 'Aerial view of grassland and a water body' },
  { src: '/images/restoration-after-3.jpg', alt: 'Aerial view across the open grassland landscape' },
  { src: '/images/wildlife-elephants-1.jpg', alt: 'A group of elephants in green woodland' },
  { src: '/images/wildlife-elephants-2.jpg', alt: 'Elephants moving through green vegetation' },
] as const;

export default function RestorationGallery() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setIndex(current => (current + 1) % afterViews.length), 6000);
    return () => window.clearInterval(timer);
  }, [paused]);
  const select = (next: number) => setIndex((next + afterViews.length) % afterViews.length);
  return <section id="gallery" tabIndex={-1} className="section field-images" aria-label="Restoration field images">
    <div className="container">
      <SectionHeading label={profile.gallery.label} description={profile.gallery.introduction}>{profile.gallery.heading}</SectionHeading>
      <div className="field-images-grid">
        <figure className="field-image-panel"><img src="/images/restoration-before.jpg" alt="Aerial grassland view supplied as the before image" loading="lazy" width="1280" height="720" /><figcaption><strong>Before</strong><span>Starting landscape</span></figcaption></figure>
        <div className="after-slideshow" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }}>
          <figure className="field-image-panel"><img key={afterViews[index].src} src={afterViews[index].src} alt={afterViews[index].alt} loading="lazy" width="1600" height="900" /><figcaption><strong>After &amp; field views</strong><span>{index + 1} / {afterViews.length}</span></figcaption></figure>
          <div className="slideshow-controls"><button type="button" onClick={() => select(index - 1)} aria-label="Previous field image">← Previous</button><div className="slideshow-dots" aria-label="Choose field image">{afterViews.map((view, position) => <button key={view.src} type="button" className={position === index ? 'is-active' : ''} aria-label={`Show field image ${position + 1}`} aria-current={position === index ? 'true' : undefined} onClick={() => select(position)} />)}</div><button type="button" onClick={() => select(index + 1)} aria-label="Next field image">Next →</button></div>
        </div>
      </div>
    </div>
  </section>;
}
