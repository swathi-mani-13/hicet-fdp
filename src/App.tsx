import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { AccreditationsSection } from './components/AccreditationsSection';
import { PrincipalSection } from './components/PrincipalSection';
import { TopicsSection } from './components/TopicsSection';
import { TimelineSection } from './components/TimelineSection';
import { CommitteeSection } from './components/CommitteeSection';
import { RegistrationSection } from './components/RegistrationSection';
import { FooterSection } from './components/FooterSection';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FFFDF5] text-[#0B1120]">
        <a
          href="#about"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-[#0B1120] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#FFF044]"
        >
          Skip to programme content
        </a>

        <Navbar />

        <main>
          <HeroSection />
          <AboutSection />
          <AccreditationsSection />
          <PrincipalSection />
          <TopicsSection />
          <TimelineSection />
          <CommitteeSection />
          <RegistrationSection />
        </main>

        <FooterSection />
      </div>
    </MotionConfig>
  );
}

export default App;
