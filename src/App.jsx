import { useCallback, useState } from 'react';
import About from './components/About';
import Closing from './components/Closing';
import Features from './components/Features';
import Footer from './components/Footer';
import Hero from './components/Hero';
import InfoPages from './components/InfoPages';
import Lightbox from './components/Lightbox';
import Navbar, { ScrollProgress } from './components/Navbar';
import Ticker from './components/Ticker';
import Workflow from './components/Workflow';

export default function App() {
  const [lightbox, setLightbox] = useState(null);

  const goTo = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const closeLightbox = useCallback(() => setLightbox(null), []);

  return (
    <div className="site">
      <ScrollProgress />
      <Navbar goTo={goTo} />
      <main id="top">
        <Hero goTo={goTo} />
        <Ticker />
        <Workflow onExpand={setLightbox} />
        <Features />
        <InfoPages />
        <About />
        <Closing />
      </main>
      <Footer goTo={goTo} />
      {lightbox && <Lightbox item={lightbox} onClose={closeLightbox} />}
    </div>
  );
}
