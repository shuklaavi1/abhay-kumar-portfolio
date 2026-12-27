import { profile } from '../content/profile';
import { publications } from '../content/publications';
import SectionHeading from './SectionHeading';

export default function PublicationList() {
  return <section id="research" tabIndex={-1} className="section section-soft" aria-label="Research and publications">
    <div className="container">
      <SectionHeading label={profile.research.label} description={profile.research.introduction}>{profile.research.heading}</SectionHeading>
      {publications.filter(item => item.approvedForPublic && item.metadataVerified).map(item => <article key={item.id} className="publication">
        <div className="publication-year">{item.year}</div><div><h3>{item.title}</h3>
          <p className="publication-meta">{item.authors.join(', ')}</p>
          <p className="publication-meta mt-2"><em>{item.journal}</em>{item.volume && ` · ${item.volume}${item.issue ? `(${item.issue})` : ''}`}{item.articleNumber && ` · Article ${item.articleNumber}`}{!item.volume && ' · Published online'}</p>
          <div className="publication-tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
          <a className="text-link" href={item.url} target="_blank" rel="noopener noreferrer">Read the publication · DOI {item.doi}<span className="sr-only"> (opens a new tab)</span></a>
        </div>
      </article>)}
    </div>
  </section>;
}
