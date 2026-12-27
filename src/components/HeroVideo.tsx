import { useManualVideoLoop } from '../hooks/useManualVideoLoop';
import { useReducedMotion, useSaveData } from '../hooks/useReducedMotion';

export const HERO_VIDEO_URL = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_083109_283f3553-e28f-428b-a723-d639c617eb2b.mp4';

interface HeroVideoProps {
  src?: string;
}

export function HeroVideo({ src = HERO_VIDEO_URL }: HeroVideoProps) {
  const reducedMotion = useReducedMotion();
  const saveData = useSaveData();
  const enabled = !reducedMotion && !saveData;
  const { videoRef, layerRef, state, togglePlayback } = useManualVideoLoop({ enabled, source: src });
  const manualPause = state === 'paused';
  const unavailable = state === 'unavailable';

  return (
    <div className="hero-video-layer" ref={layerRef} data-playback-state={state}>
      <video
        ref={videoRef}
        className="hero-video"
        src={enabled ? src : undefined}
        muted
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        disablePictureInPicture
      />
      <div className="hero-video-overlay" aria-hidden="true" />
      <div className="hero-video-controls">
        {enabled && !unavailable && (
          <button
            type="button"
            className="hero-video-control"
            onClick={togglePlayback}
            aria-label={manualPause ? 'Play background video' : 'Pause background video'}
          >
            <span aria-hidden="true">{manualPause ? '▶' : 'Ⅱ'}</span>
            {manualPause ? 'Play video' : 'Pause video'}
          </button>
        )}
        {unavailable && <span className="sr-only" role="status">Background film unavailable</span>}
      </div>
    </div>
  );
}
