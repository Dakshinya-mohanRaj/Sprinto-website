import { useCallback, useEffect, useState } from 'react';
import Footer from './components/Footer';
import Hero from './components/Hero';
import About from './components/About';
import Navbar, { ScrollProgress } from './components/Navbar';
import TrySprinto from './components/TrySprinto';

const readPage = () => (window.location.hash.startsWith('#try') ? 'try' : 'about');

export default function App() {
  const [page, setPage] = useState(readPage);

  useEffect(() => {
    const syncPage = () => setPage(readPage());
    window.addEventListener('hashchange', syncPage);
    return () => window.removeEventListener('hashchange', syncPage);
  }, []);

  const goToPage = useCallback((nextPage) => {
    setPage(nextPage);
    if (window.location.hash !== `#${nextPage}`) {
      window.location.hash = nextPage;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="site">
      <ScrollProgress />
      <Navbar page={page} navigate={goToPage} />
      {page === 'about' ? (
        <main id="top">
          <Hero onExplore={() => goToPage('try')} />
          <About />
        </main>
      ) : (
        <TrySprinto />
      )}
      <Footer navigate={goToPage} />
    </div>
  );
}
