import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import JourneyTimeline from './components/JourneyTimeline';
import RestorationImpact from './components/RestorationImpact';
import QilaCaseStudy from './components/QilaCaseStudy';
import BiodiversityResponse from './components/BiodiversityResponse';
import PublicationList from './components/PublicationList';
import RestorationGallery from './components/RestorationGallery';
import StoryVideo from './components/StoryVideo';
import Consultation from './components/Consultation';
import Footer from './components/Footer';
import { qilaCaseStudy } from './content/restoration';

export default function App() {
  return <><a className="skip-link" href="#main">Skip to content</a><Header />
    <main id="main" tabIndex={-1}>
      <Hero /><About /><JourneyTimeline /><RestorationImpact />{qilaCaseStudy.approvedForPublic && <QilaCaseStudy />}<BiodiversityResponse /><PublicationList /><RestorationGallery /><StoryVideo />
      <Consultation />
    </main><Footer />
  </>;
}
