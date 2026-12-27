import { profile } from '../content/profile';
import { timeline, fieldFoundations, skillGroups } from '../content/timeline';
import SectionHeading from './SectionHeading';

export default function JourneyTimeline() {
  return <section id="journey" tabIndex={-1} className="section section-soft" aria-label="Career and education">
    <div className="container">
      <div className="journey-layout">
        <SectionHeading label={profile.journey.label} description={profile.journey.introduction}>{profile.journey.heading}</SectionHeading>
        <ol className="timeline">
          {timeline.filter(item => item.approvedForPublic).map(item => <li className="timeline-item" key={item.id}>
            <span className="timeline-date">{item.dateLabel}</span><h3>{item.title}</h3><p className="mb-2">{item.location}</p><p>{item.description}</p>
          </li>)}
        </ol>
      </div>
      <div className="foundations">
        <h3 className="subheading">{profile.journey.foundationsHeading}</h3>
        <div className="foundation-grid">{fieldFoundations.filter(item => item.approvedForPublic).map(item => <article className="foundation-card" key={item.id}>
          <h4>{item.title}</h4><p className="foundation-location">{item.location}{item.duration ? ` · ${item.duration}` : ''}</p><p className="foundation-description">{item.description}</p>
        </article>)}</div>
        <div className="skills-block">
          <h3 className="subheading">{profile.journey.skillsHeading}</h3>
          <dl className="skills">{skillGroups.map(group => <div key={group.title}><dt>{group.title}</dt><dd>{group.items.join(' · ')}</dd></div>)}</dl>
        </div>
      </div>
    </div>
  </section>;
}
