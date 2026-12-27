import { useId, useState } from 'react';

export interface BeforeAfterImage {
  src: string;
  alt: string;
  dateLabel: string;
  season: string;
  credit: string;
  approvedForPublic: boolean;
  width?: number;
  height?: number;
  srcSet?: string;
}

export interface BeforeAfterSliderProps {
  before?: BeforeAfterImage;
  after?: BeforeAfterImage;
  comparisonNote?: string;
  className?: string;
}

/** Only a complete, approved pair can be presented as photographic evidence. */
function isApprovedImage(image?: BeforeAfterImage): image is BeforeAfterImage {
  return Boolean(
    image?.approvedForPublic && image.src.trim() && image.alt.trim() &&
    image.dateLabel.trim() && image.season.trim() && image.credit.trim(),
  );
}

export function BeforeAfterSlider({
  before,
  after,
  comparisonNote,
  className = '',
}: BeforeAfterSliderProps) {
  const [split, setSplit] = useState(50);
  const [failedSources, setFailedSources] = useState<string[]>([]);
  const id = useId();
  const approvedPair = isApprovedImage(before) && isApprovedImage(after);
  const imageFailed = approvedPair && (
    failedSources.includes(before.src) || failedSources.includes(after.src)
  );
  const showImages = approvedPair && !imageFailed;
  const fallbackMessage = imageFailed
    ? 'The comparison photographs could not be loaded. This neutral preview is not field evidence.'
    : 'Dated, approved photographs of the same site are awaiting submission. This neutral preview is not field evidence.';

  function markFailed(src: string) {
    setFailedSources((sources) => sources.includes(src) ? sources : [...sources, src]);
  }

  return (
    <figure className={`comparison ${className}`.trim()}>
      <div className={`comparison-stage${showImages ? '' : ' comparison-preview'}`}>
        {showImages ? (
          <>
            <img
              className="comparison-image comparison-after"
              src={after.src}
              srcSet={after.srcSet}
              sizes="(max-width: 768px) calc(100vw - 40px), min(100vw - 64px, 1280px)"
              alt={after.alt}
              width={after.width ?? 1600}
              height={after.height ?? 900}
              loading="lazy"
              decoding="async"
              onError={() => markFailed(after.src)}
            />
            <div className="comparison-before" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}>
              <img
                className="comparison-image"
                src={before.src}
                srcSet={before.srcSet}
                sizes="(max-width: 768px) calc(100vw - 40px), min(100vw - 64px, 1280px)"
                alt={before.alt}
                width={before.width ?? 1600}
                height={before.height ?? 900}
                loading="lazy"
                decoding="async"
                onError={() => markFailed(before.src)}
              />
            </div>
          </>
        ) : (
          <>
            <div className="comparison-placeholder comparison-placeholder-after" aria-hidden="true" />
            <div
              className="comparison-placeholder comparison-placeholder-before"
              style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
              aria-hidden="true"
            />
            <div className="comparison-preview-message">
              <span className="eyebrow">Preview only</span>
              <p>A landscape, documented over time.</p>
              <span>Approved before &amp; after photographs pending</span>
            </div>
          </>
        )}
        <span className="comparison-label comparison-label-before">
          Before{!showImages && <span> · Preview</span>}
        </span>
        <span className="comparison-label comparison-label-after">
          After{!showImages && <span> · Preview</span>}
        </span>
        <div className="comparison-divider" style={{ left: `${split}%` }} aria-hidden="true">
          <span className="comparison-handle">↔</span>
        </div>
      </div>

      <div className="comparison-controls">
        <label className="comparison-range-label" htmlFor={`${id}-range`}>
          {showImages ? 'Compare the landscape' : 'Explore the comparison preview'}
        </label>
        <input
          id={`${id}-range`}
          className="comparison-range"
          type="range"
          min={0}
          max={100}
          step={1}
          value={split}
          onChange={(event) => setSplit(Number(event.currentTarget.value))}
          aria-label="Before and after comparison"
          aria-valuetext={`${split}% Before, ${100 - split}% After${showImages ? '' : '; preview only'}`}
          aria-describedby={`${id}-description`}
          style={{ touchAction: 'pan-y' }}
        />
        <div className="comparison-endpoints">
          <button className="text-button" type="button" onClick={() => setSplit(100)}>Show before</button>
          <span aria-hidden="true">{split}% / {100 - split}%</span>
          <button className="text-button" type="button" onClick={() => setSplit(0)}>Show after</button>
        </div>
      </div>

      <figcaption id={`${id}-description`} className="comparison-caption">
        {showImages ? (
          <>
            <div className="comparison-sources">
              <p><strong>Before:</strong> {before.dateLabel} · {before.season}<br />Credit: {before.credit}</p>
              <p><strong>After:</strong> {after.dateLabel} · {after.season}<br />Credit: {after.credit}</p>
            </div>
            {comparisonNote && <p>{comparisonNote}</p>}
          </>
        ) : <p role={imageFailed ? 'status' : undefined}>{fallbackMessage}</p>}
      </figcaption>
    </figure>
  );
}

export default BeforeAfterSlider;
