import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import BeforeAfterSlider from '../../src/components/BeforeAfterSlider';
import type { BeforeAfterImage } from '../../src/components/BeforeAfterSlider';
import FieldGallery from '../../src/components/FieldGallery';
import type { GalleryItem } from '../../src/components/FieldGallery';
import '../../src/styles/theme.css';

// Diagrams used exclusively by the development test entrypoint, never project photos.
function syntheticDiagram(label: string, color: string) {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900"><rect width="1200" height="900" fill="${color}"/><path d="M0 0L1200 900M1200 0L0 900" stroke="#777" stroke-width="3"/><rect x="100" y="350" width="1000" height="200" fill="white"/><text x="600" y="445" font-size="40" text-anchor="middle">SYNTHETIC TEST DIAGRAM ${label}</text><text x="600" y="495" font-size="28" text-anchor="middle">Not a project photograph</text></svg>`,
  )}`;
}

const invalidImage = 'data:image/png;base64,bm90LWFuLWltYWdl';
const before: BeforeAfterImage = {
  src: syntheticDiagram('A', '#deded8'), alt: 'Synthetic before test diagram',
  dateLabel: 'Synthetic test date', season: 'Not applicable', credit: 'Automated test fixture',
  approvedForPublic: true, width: 1200, height: 900,
};
const after: BeforeAfterImage = {
  ...before, src: syntheticDiagram('B', '#c9c9c3'), alt: 'Synthetic after test diagram',
};
const gallery: GalleryItem[] = [
  { id: 'first', src: before.src, alt: 'Synthetic gallery diagram A', caption: 'Synthetic grassland fixture', credit: 'Test fixture author', category: 'Grasslands', approvedForPublic: true },
  { id: 'second', src: after.src, alt: 'Synthetic gallery diagram B', caption: 'Synthetic wildlife fixture', credit: 'Test fixture author', category: 'Wildlife', approvedForPublic: true },
  { id: 'third', src: syntheticDiagram('C', '#e8e8e2'), alt: 'Synthetic gallery diagram C', caption: 'Synthetic training fixture', credit: 'Test fixture author', category: 'Training', approvedForPublic: true },
  { id: 'failed', src: invalidImage, alt: 'Synthetic image failure fixture', caption: 'Unavailable image fixture', credit: 'Test fixture author', category: 'Fieldwork', approvedForPublic: true },
  { id: 'unapproved', src: syntheticDiagram('PRIVATE', '#fff'), alt: 'Unapproved fixture', caption: 'Unapproved flora fixture', credit: 'Test fixture author', category: 'Flora', approvedForPublic: false },
  { id: 'incomplete', src: before.src, alt: 'Incomplete fixture', caption: 'Missing credit fixture', credit: '', category: 'Flora', approvedForPublic: true },
];

export function EvidenceFixtures() {
  return (
    <main className="fixture-main">
      <h1>Synthetic interaction fixtures</h1>
      <p>Automated test diagrams only. No authentic field evidence is represented here.</p>
      <section className="fixture-section" aria-labelledby="paired-heading">
        <h2 id="paired-heading">Approved comparison fixture</h2>
        <BeforeAfterSlider before={before} after={after} comparisonNote="Synthetic diagrams share framing and are used to test the interface only." />
      </section>
      <section className="fixture-section" aria-labelledby="preview-heading">
        <h2 id="preview-heading">Unapproved comparison fixture</h2>
        <BeforeAfterSlider before={{ ...before, approvedForPublic: false }} after={after} />
      </section>
      <section className="fixture-section" aria-labelledby="failed-heading">
        <h2 id="failed-heading">Failed comparison fixture</h2>
        <BeforeAfterSlider before={{ ...before, src: invalidImage }} after={after} />
      </section>
      <section className="fixture-section" aria-labelledby="gallery-heading">
        <h2 id="gallery-heading">Gallery fixture</h2>
        <FieldGallery items={gallery} />
      </section>
      <section className="fixture-section" aria-labelledby="empty-heading">
        <h2 id="empty-heading">Empty gallery fixture</h2>
        <FieldGallery />
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(<StrictMode><EvidenceFixtures /></StrictMode>);
