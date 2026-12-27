import { useEffect, useId, useMemo, useRef, useState } from 'react';

export const GALLERY_CATEGORIES = ['Grasslands', 'Wildlife', 'Fieldwork', 'Flora', 'Training'] as const;
export type GalleryCategory = typeof GALLERY_CATEGORIES[number];

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  credit: string;
  category: GalleryCategory;
  approvedForPublic: boolean;
  year?: string;
  width?: number;
  height?: number;
  srcSet?: string;
}

export interface FieldGalleryProps {
  items?: readonly GalleryItem[];
  className?: string;
}

const EMPTY_ITEMS: readonly GalleryItem[] = [];

export function FieldGallery({ items = EMPTY_ITEMS, className = '' }: FieldGalleryProps) {
  const [category, setCategory] = useState<GalleryCategory | 'All'>('All');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [failedSources, setFailedSources] = useState<string[]>([]);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const id = useId();
  const approvedItems = useMemo(() => items.filter((item) => (
    item.approvedForPublic && item.src.trim() && item.alt.trim() &&
    item.caption.trim() && item.credit.trim() && GALLERY_CATEGORIES.includes(item.category)
  )), [items]);
  const visibleItems = approvedItems.filter((item) => category === 'All' || item.category === category);
  const selectedIndex = visibleItems.findIndex((item) => item.id === selectedId);
  const selected = visibleItems[selectedIndex];
  const isOpen = Boolean(selected);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
      closeRef.current?.focus();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previousOverflow; };
  }, [isOpen]);

  function closeLightbox() {
    setSelectedId(null);
  }

  function restoreFocus() {
    // A native close event can arrive after a rapid keyboard re-open.
    if (!dialogRef.current?.open && openerRef.current?.isConnected) openerRef.current.focus();
  }

  function navigate(direction: -1 | 1) {
    if (!visibleItems.length) return;
    const nextIndex = (selectedIndex + direction + visibleItems.length) % visibleItems.length;
    setSelectedId(visibleItems[nextIndex].id);
  }

  function markFailed(src: string) {
    setFailedSources((sources) => sources.includes(src) ? sources : [...sources, src]);
  }

  return (
    <div className={`field-gallery ${className}`.trim()}>
      {approvedItems.length === 0 ? (
        <div className="gallery-empty">
          <span className="gallery-empty-mark" aria-hidden="true">↗</span>
          <div>
            <p className="gallery-empty-title">A field archive, taking shape.</p>
            <p>Original photographs will appear here once captions, credits and permission for public use are confirmed.</p>
          </div>
          <span className="asset-status">Photographs pending</span>
        </div>
      ) : (
        <>
          <div className="gallery-filters" role="group" aria-label="Filter field photographs">
            {(['All', ...GALLERY_CATEGORIES.filter((value) => approvedItems.some((item) => item.category === value))] as const).map((value) => (
              <button
                key={value}
                className={`gallery-filter${category === value ? ' is-active' : ''}`}
                type="button"
                aria-pressed={category === value}
                onClick={() => setCategory(value)}
              >{value}</button>
            ))}
          </div>
          <p className="sr-only" role="status">{visibleItems.length} {visibleItems.length === 1 ? 'photograph' : 'photographs'} shown</p>
          <div className="gallery-grid">
            {visibleItems.map((item) => (
              <figure key={item.id} className="gallery-card">
                <button
                  type="button"
                  className="gallery-image-button"
                  aria-label={`Open photograph: ${item.caption}`}
                  aria-haspopup="dialog"
                  onClick={(event) => {
                    openerRef.current = event.currentTarget;
                    setSelectedId(item.id);
                  }}
                >
                  {failedSources.includes(item.src) ? (
                    <span className="gallery-image-fallback">Photograph unavailable</span>
                  ) : (
                    <img
                      src={item.src}
                      srcSet={item.srcSet}
                      sizes="(max-width: 640px) calc(100vw - 40px), (max-width: 1024px) calc((100vw - 64px) / 2), 400px"
                      alt={item.alt}
                      width={item.width ?? 1200}
                      height={item.height ?? 900}
                      loading="lazy"
                      decoding="async"
                      onError={() => markFailed(item.src)}
                    />
                  )}
                  <span className="gallery-open-mark" aria-hidden="true">↗</span>
                </button>
                <figcaption>
                  <p>{item.caption}</p>
                  <span>{item.category}{item.year ? ` · ${item.year}` : ''} · Credit: {item.credit}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </>
      )}

      <dialog
        ref={dialogRef}
        className="gallery-lightbox"
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-credit`}
        onCancel={(event) => { event.preventDefault(); closeLightbox(); }}
        onClose={restoreFocus}
        onKeyDown={(event) => {
          if (event.key === 'Tab') {
            const controls = [...event.currentTarget.querySelectorAll<HTMLButtonElement>('button:not([disabled])')];
            const first = controls[0];
            const last = controls.at(-1);
            if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
            else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
          }
          if (event.key === 'ArrowLeft') { event.preventDefault(); navigate(-1); }
          if (event.key === 'ArrowRight') { event.preventDefault(); navigate(1); }
        }}
      >
        <div className="gallery-lightbox-toolbar">
          <span>{selectedIndex >= 0 ? `${selectedIndex + 1} / ${visibleItems.length}` : ''}</span>
          <button ref={closeRef} className="gallery-lightbox-close" type="button" onClick={closeLightbox} aria-label="Close photograph">Close <span aria-hidden="true">×</span></button>
        </div>
        {selected && (
          <figure className="gallery-lightbox-content">
            <div className="gallery-lightbox-image">
              {failedSources.includes(selected.src) ? (
                <p className="gallery-image-fallback" role="status">This photograph could not be loaded. {selected.alt}</p>
              ) : (
                <img
                  src={selected.src}
                  srcSet={selected.srcSet}
                  sizes="90vw"
                  alt={selected.alt}
                  width={selected.width ?? 1200}
                  height={selected.height ?? 900}
                  decoding="async"
                  onError={() => markFailed(selected.src)}
                />
              )}
            </div>
            <figcaption aria-live="polite">
              <h3 id={`${id}-title`}>{selected.caption}</h3>
              <p id={`${id}-credit`}>{selected.category}{selected.year ? ` · ${selected.year}` : ''} · Credit: {selected.credit}</p>
            </figcaption>
          </figure>
        )}
        {visibleItems.length > 1 && (
          <div className="gallery-lightbox-navigation">
            <button className="text-button" type="button" onClick={() => navigate(-1)} aria-label="Previous photograph">← Previous</button>
            <button className="text-button" type="button" onClick={() => navigate(1)} aria-label="Next photograph">Next →</button>
          </div>
        )}
      </dialog>
    </div>
  );
}

export default FieldGallery;
