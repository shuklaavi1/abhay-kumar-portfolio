import { profile } from '../content/profile';
import { restorationSequence, speciesTargets, wildlifeObservations } from '../content/restoration';
import SectionHeading from './SectionHeading';

export default function BiodiversityResponse() {
  const targets = speciesTargets.filter(record => record.approvedForPublic && record.evidenceType === 'planning-target');
  const observations = wildlifeObservations.filter(record => record.approvedForPublic && record.evidenceType !== 'planning-target');
  return <section className="section" aria-label="Habitat and wildlife monitoring">
    <div className="container">
      <SectionHeading label={profile.biodiversity.label} description={profile.biodiversity.introduction}>{profile.biodiversity.heading}</SectionHeading>
      <ol className="recovery-sequence">{restorationSequence.map(item => <li key={item.number}><h3>{item.title}</h3><p>{item.description}</p></li>)}</ol>
      {targets.length > 0 && <div className="mt-12"><h3 className="subheading">{profile.biodiversity.targetsLabel}</h3><div className="species-targets">{targets.map(target => <span key={target.id}>{target.commonName}{target.scientificName && <> · <em>{target.scientificName}</em></>}</span>)}</div><p className="evidence-note">{profile.biodiversity.targetsNote}</p></div>}
      {observations.length > 0 && <ul className="mt-8">{observations.map(record => <li key={record.id}>{record.commonName} · {record.dateLabel} · {record.evidenceType}<p>{record.description}</p></li>)}</ul>}
    </div>
  </section>;
}
