import { profile } from '../content/profile';
import { qilaCaseStudy } from '../content/restoration';
import BeforeAfterSlider from './BeforeAfterSlider';
import SectionHeading from './SectionHeading';

export default function QilaCaseStudy() {
  const pair = qilaCaseStudy.approvedForPublic && qilaCaseStudy.comparison?.approvedForPublic ? qilaCaseStudy.comparison : null;
  // A complete pair must include dates, season and credits before this adapter releases it.
  const before = pair?.before.dateLabel && pair.before.season ? { ...pair.before, dateLabel: pair.before.dateLabel, season: pair.before.season } : undefined;
  const after = pair?.after.dateLabel && pair.after.season ? { ...pair.after, dateLabel: pair.after.dateLabel, season: pair.after.season } : undefined;
  if (!qilaCaseStudy.approvedForPublic) return null;
  return <section id="qila" tabIndex={-1} className="section section-soft" aria-label="Qila Grassland case study">
    <div className="container">
      <div className="section-topline"><SectionHeading label={profile.qila.label}>{profile.qila.heading}</SectionHeading><span className="location-label">QILA GRASSLAND · BETLA RANGE</span></div>
      <p className="section-intro mb-8">{qilaCaseStudy.introduction}</p>
      {pair && <BeforeAfterSlider before={before} after={after} comparisonNote={pair.comparisonNote} />}
      <div className="case-narrative">{qilaCaseStudy.chapters.map(chapter => <article key={chapter.number}><h3>{chapter.title}</h3><p>{chapter.description}</p></article>)}</div>
    </div>
  </section>;
}
