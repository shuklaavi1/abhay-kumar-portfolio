import { useCallback, useEffect, useRef, useState } from 'react';
import { videoOpacity } from '../lib/videoOpacity';

export type VideoPlaybackState = 'loading' | 'playing' | 'paused' | 'suspended' | 'unavailable' | 'disabled';

interface ManualVideoLoopOptions {
  enabled: boolean;
  /** A changed source starts a fresh media lifecycle, but preserves user pause. */
  source: string;
}

export function useManualVideoLoop({ enabled, source }: ManualVideoLoopOptions) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const manualPauseRef = useRef(false);
  const toggleRef = useRef<() => void>(() => undefined);
  const [state, setState] = useState<VideoPlaybackState>(enabled ? 'loading' : 'disabled');
  const togglePlayback = useCallback(() => toggleRef.current(), []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let disposed = false;
    let failed = false;
    let inView = typeof IntersectionObserver === 'undefined';
    let frame: number | null = null;
    let restartTimer: ReturnType<typeof setTimeout> | null = null;
    let restarting = false;
    let needsRestart = false;
    let pendingPlay = false;
    let playGeneration = 0;

    video.style.opacity = '0';
    video.muted = true;

    const canPlay = () => enabled && !disposed && !failed && !manualPauseRef.current && !document.hidden && inView;

    const cancelFrame = () => {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
    };

    const cancelRestart = () => {
      if (restartTimer !== null) clearTimeout(restartTimer);
      restartTimer = null;
      restarting = false;
    };

    const pause = () => {
      // An intentionally aborted play promise must not become a terminal error.
      playGeneration += 1;
      pendingPlay = false;
      cancelFrame();
      cancelRestart();
      video.pause();
    };

    const fail = () => {
      if (disposed || failed) return;
      failed = true;
      pause();
      video.style.opacity = '0';
      setState('unavailable');
    };

    const tick = () => {
      frame = null;
      if (!canPlay() || video.paused || restarting) return;
      video.style.opacity = String(videoOpacity(video.currentTime, video.duration));
      frame = requestAnimationFrame(tick);
    };

    const animate = () => {
      if (frame === null && canPlay() && !video.paused && !restarting) {
        frame = requestAnimationFrame(tick);
      }
    };

    const play = () => {
      if (!canPlay() || pendingPlay) return;
      if (!video.paused && !video.ended) {
        setState('playing');
        animate();
        return;
      }

      const generation = ++playGeneration;
      pendingPlay = true;
      try {
        const result = video.play();
        Promise.resolve(result).then(() => {
          if (disposed || generation !== playGeneration) return;
          pendingPlay = false;
          if (!canPlay()) {
            pause();
            return;
          }
          setState('playing');
          animate();
        }).catch(() => {
          if (disposed || generation !== playGeneration) return;
          pendingPlay = false;
          if (canPlay()) fail();
        });
      } catch {
        pendingPlay = false;
        fail();
      }
    };

    const restart = () => {
      if (!canPlay() || restarting) return;
      restarting = true;
      cancelFrame();
      video.style.opacity = '0';
      restartTimer = setTimeout(() => {
        restartTimer = null;
        restarting = false;
        if (!canPlay()) return;
        try {
          video.currentTime = 0;
          needsRestart = false;
          play();
        } catch {
          fail();
        }
      }, 100);
    };

    const synchronize = () => {
      if (disposed || failed) return;
      if (!canPlay()) {
        pause();
        setState(!enabled ? 'disabled' : manualPauseRef.current ? 'paused' : 'suspended');
        return;
      }
      if (needsRestart || video.ended) restart();
      else play();
    };

    const onEnded = () => {
      needsRestart = true;
      video.style.opacity = '0';
      cancelFrame();
      restart();
    };

    const onPlaying = () => {
      if (!canPlay()) {
        pause();
        return;
      }
      setState('playing');
      animate();
    };

    const onMetadata = () => {
      if (!Number.isFinite(video.duration) || video.duration <= 0) fail();
    };

    toggleRef.current = () => {
      if (!enabled || failed || disposed) return;
      manualPauseRef.current = !manualPauseRef.current;
      synchronize();
    };

    if (!enabled) {
      pause();
      return () => {
        disposed = true;
        pause();
        toggleRef.current = () => undefined;
      };
    }

    video.addEventListener('ended', onEnded);
    video.addEventListener('playing', onPlaying);
    video.addEventListener('loadedmetadata', onMetadata);
    video.addEventListener('error', fail);
    document.addEventListener('visibilitychange', synchronize);

    const observer = typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(([entry]) => {
        if (!entry || disposed) return;
        inView = entry.isIntersecting;
        synchronize();
      }, { threshold: 0 })
      : null;
    observer?.observe(layerRef.current ?? video);
    synchronize();

    return () => {
      disposed = true;
      pause();
      observer?.disconnect();
      video.removeEventListener('ended', onEnded);
      video.removeEventListener('playing', onPlaying);
      video.removeEventListener('loadedmetadata', onMetadata);
      video.removeEventListener('error', fail);
      document.removeEventListener('visibilitychange', synchronize);
      toggleRef.current = () => undefined;
    };
  }, [enabled, source]);

  const playbackState: VideoPlaybackState = enabled ? state : 'disabled';
  return { videoRef, layerRef, state: playbackState, togglePlayback };
}
