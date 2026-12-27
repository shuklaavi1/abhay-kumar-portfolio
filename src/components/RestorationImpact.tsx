import { profile } from '../content/profile';
import { restorationFocus } from '../content/restoration';
import SectionHeading from './SectionHeading';

export default function RestorationImpact() {
  return <section id="fieldwork" tabIndex={-1} className="section" aria-label="Conservation fieldwork">
    <div className="container">
      <SectionHeading label={profile.restoration.label} description={profile.restoration.introduction}>{profile.restoration.heading}</SectionHeading>
      <div className="impact-list">{restorationFocus.filter(item => item.approvedForPublic).map(item => <article className="impact-row" key={item.id}>
        <h3>{item.title}</h3><div><p>{item.description}</p></div>
      </article>)}</div>
    </div>
  </section>;
}
