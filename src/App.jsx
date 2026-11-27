import { useState } from 'react';
import Loading from './components/Loading.jsx';
import Nav from './components/Nav.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Portfolio from './pages/Portfolio.jsx';
import Achievements from './pages/Achievements.jsx';
import Contact from './pages/Contact.jsx';
import { useRoute } from './router.js';

const PAGE_COMPONENTS = {
  home: Home,
  about: About,
  portfolio: Portfolio,
  achievements: Achievements,
  contact: Contact,
};

// Show the loading animation only once per browser session.
function shouldShowIntro() {
  try {
    return sessionStorage.getItem('introSeen') !== '1';
  } catch {
    return true;
  }
}

export default function App() {
  const route = useRoute();
  const [showIntro, setShowIntro] = useState(shouldShowIntro);
  const Page = PAGE_COMPONENTS[route];

  const finishIntro = () => {
    try {
      sessionStorage.setItem('introSeen', '1');
    } catch {
      /* storage blocked: the intro will simply play again next time */
    }
    setShowIntro(false);
  };

  return (
    <>
      {showIntro && <Loading onDone={finishIntro} />}
      <div className="page-bg" aria-hidden="true" />
      <Nav active={route} />
      <main key={route} className="page-enter">
        <Page />
      </main>
      <Footer />
    </>
  );
}
