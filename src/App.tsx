import { AppProvider } from './components/AppContext';
import Header from './components/Header';
import Hero from './components/Hero';
import Manifesto from './components/Manifesto';
import Portfolio from './components/Portfolio';
import Artists from './components/Artists';
import Studio from './components/Studio';
import Planner from './components/Planner';
import Care from './components/Care';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Lightbox from './components/Lightbox';
import WhatsAppFloat from './components/WhatsAppFloat';
import { useRevealAll } from './hooks';

function Page() {
  useRevealAll();
  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Manifesto />
        <Portfolio />
        <Artists />
        <Studio />
        <Planner />
        <Care />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
      <Lightbox />
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Page />
    </AppProvider>
  );
}
