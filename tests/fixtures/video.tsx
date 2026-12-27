import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HeroVideo } from '../../src/components/HeroVideo';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Video fixture root is missing');

const root = createRoot(rootElement);
// Explicitly opt into the supplied remote media for separate manual verification.
// Automated tests use a mock source and intercept the browser media API.
const src = new URLSearchParams(window.location.search).has('live')
  ? undefined
  : 'https://media.invalid/hero-fixture.mp4';

root.render(<StrictMode><HeroVideo src={src} /></StrictMode>);
window.addEventListener('test:unmount', () => root.unmount(), { once: true });
