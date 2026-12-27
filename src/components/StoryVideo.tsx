import { useRef, useState } from 'react';

const videoId = 'L-muIl2nO5s';

export default function StoryVideo() {
  const frame = useRef<HTMLIFrameElement>(null);
  const [muted, setMuted] = useState(true);
  const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&playsinline=1&controls=1&enablejsapi=1&rel=0&origin=${encodeURIComponent(window.location.origin)}`;
  const toggleSound = () => {
    frame.current?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func: muted ? 'unMute' : 'mute', args: [] }), 'https://www.youtube.com');
    setMuted(!muted);
  };
  return <section className="section section-soft story-section" aria-label="Our story video"><div className="container story-layout">
    <div><p className="eyebrow">THE WORK IN MOTION</p><h2>View our story.</h2><p className="section-intro">A closer look at the landscapes and fieldwork behind the conservation effort.</p><button className="text-button story-sound" type="button" onClick={toggleSound}>{muted ? 'Unmute video' : 'Mute video'}</button></div>
    <div className="story-frame"><iframe ref={frame} title="View our story" src={embedUrl} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen loading="eager" referrerPolicy="strict-origin-when-cross-origin" /><a href={`https://youtu.be/${videoId}`} target="_blank" rel="noopener noreferrer">Watch on YouTube<span className="sr-only"> (opens a new tab)</span></a></div>
  </div></section>;
}
