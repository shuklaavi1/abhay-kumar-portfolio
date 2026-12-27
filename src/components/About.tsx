import { useState } from 'react';
import { profile } from '../content/profile';
import SectionHeading from './SectionHeading';

export default function About() {
  const [failed, setFailed] = useState(false);
  const { about } = profile;
  const portrait = about.portrait?.approvedForPublic && !failed ? about.portrait : null;
  return <section id="about" tabIndex={-1} className="section" aria-label="About Abhay">
    <div className="container about-grid">
      <figure className="portrait m-0">
        {portrait ? <img src={portrait.src} alt={portrait.alt} width={portrait.width} height={portrait.height} srcSet={portrait.srcSet} sizes="(max-width: 767px) calc(100vw - 48px), 45vw" loading="lazy" onError={() => setFailed(true)} /> : <>
          <span className="portrait-monogram" aria-hidden="true">Ak.</span>
          <figcaption className="portrait-label">Abhay Kumar<br />Grassland Biologist</figcaption>
        </>}
      </figure>
      <div className="about-copy">
        <SectionHeading label={about.label}>{about.heading}</SectionHeading>
        <p className="body-copy">{about.description}</p>
        <p className="body-copy mt-5">{about.secondary}</p>
        <div className="degree-row">{about.degrees.map(degree => <span key={degree}>{degree}</span>)}</div>
        <div className="inline-links"><a className="text-link" href="#journey">Follow the journey</a><a className="text-link" href="#research">Explore the research</a></div>
      </div>
    </div>
  </section>;
}
