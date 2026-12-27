import { profile } from '../content/profile';
import { HeroVideo } from './HeroVideo';

export default function Hero() {
  return <section id="home" tabIndex={-1} className="hero-shell" aria-labelledby="hero-heading">
    <HeroVideo src={profile.hero.videoUrl} />
    <div className="hero-content">
      <h1 id="hero-heading" className="animate-fade-rise"><span className="hero-heading-first">{profile.hero.heading}</span> <em>{profile.hero.headingEmphasis}</em></h1>
      <p className="hero-description animate-fade-rise-delay">{profile.hero.description}</p>
      <a className="button animate-fade-rise-delay-2" href={profile.hero.ctaHref}>{profile.hero.cta}</a>
    </div>
  </section>;
}
