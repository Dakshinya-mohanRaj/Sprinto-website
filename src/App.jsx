import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, Monitor, Smartphone } from 'lucide-react';
import Footer from './components/Footer';
import Hero from './components/Hero';
import About from './components/About';
import StoryPage from './components/StoryPage';
import Navbar, { ScrollProgress } from './components/Navbar';
import TrySprinto from './components/TrySprinto';
import ShopExperience from './components/ShopExperience';
import StudentExperience from './components/StudentExperience';

const readPage = () => {
  const route = window.location.hash.replace(/^#/, '');
  if (route === 'story') return 'story';
  if (route === 'try') return 'try';
  if (route === 'try/student') return 'student';
  if (route === 'try/shop') return 'shop';
  return 'home';
};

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

  const backToTry = () => goToPage('try');
  const backToHome = () => goToPage('home');

  return (
    <div className="site">
      <ScrollProgress />
      <Navbar page={page} navigate={goToPage} />
      {page === 'home' && (
        <main id="top">
          <Hero onExplore={() => goToPage('try')} />
          <About onExplore={() => goToPage('try')} />
        </main>
      )}
      {page === 'story' && (
        <main id="story-page" className="story-page">
          <div className="wrap story-page-head">
            <a
              className="demo-back"
              href="#home"
              onClick={(event) => {
                event.preventDefault();
                backToHome();
              }}
            >
              <ArrowLeft size={15} /> Back to Home
            </a>
          </div>
          <StoryPage />
        </main>
      )}
      {page === 'try' && <TrySprinto onSelect={goToPage} onBack={backToHome} />}
      {page === 'student' && (
        <main id="student-demo" className="demo-page demo-page-student">
          <div className="wrap demo-page-head">
            <button className="demo-back" onClick={backToTry}>
              <ArrowLeft size={15} /> Back to Try Now
            </button>
            <span className="demo-page-label"><Smartphone size={14} /> Student Experience · mobile view</span>
          </div>
          <div className="device-stage">
            <div className="phone-frame">
              <div className="phone-screen">
                <StudentExperience />
              </div>
            </div>
          </div>
        </main>
      )}
      {page === 'shop' && (
        <main id="shop-demo" className="demo-page demo-page-shop">
          <div className="wrap demo-page-head">
            <button className="demo-back" onClick={backToTry}>
              <ArrowLeft size={15} /> Back to Try Now
            </button>
            <span className="demo-page-label"><Monitor size={14} /> Shop Experience · desktop view</span>
          </div>
          <div className="device-stage">
            <div className="monitor-frame">
              <div className="monitor-display">
                <ShopExperience />
              </div>
            </div>
          </div>
        </main>
      )}
      <Footer navigate={goToPage} />
    </div>
  );
}
