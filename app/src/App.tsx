import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLenis } from './hooks/useLenis';
import Navigation from './sections/Navigation';
import HeroSection from './sections/HeroSection';
import FeaturesSection from './sections/FeaturesSection';
import ImmersiveNarrative from './sections/ImmersiveNarrative';
import DetailsSection from './sections/DetailsSection';
import RankingSection from './sections/RankingSection';
import Footer from './sections/Footer';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useLenis();

  useEffect(() => {
    // Initial page entrance
    gsap.fromTo(
      document.body,
      { opacity: 0 },
      { opacity: 1, duration: 0.5, ease: 'power2.out' }
    );

    // Refresh ScrollTrigger after all content loads
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div>
      <Navigation />
      <HeroSection />
      <FeaturesSection />
      <ImmersiveNarrative />
      <DetailsSection />
      <RankingSection />
      <Footer />
    </div>
  );
}

export default App;
