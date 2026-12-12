import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ReactLenis } from 'lenis/react';
import 'lenis/dist/lenis.css';
import GlobalBackgroundDoodles from './components/GlobalBackgroundDoodles';
import SketchCursor from './components/SketchCursor';
import Navbar from './components/Navbar';
import { LofiProvider } from './components/LofiPlayer';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import StudyJourney from './components/StudyJourney';
import Footer from './components/Footer';
import CertificatesPage from './pages/CertificatesPage';
import LifestylePage from './pages/LifestylePage';
import TerminalPage from './pages/TerminalPage';

function HomePage() {
  return (
    <>
      <GlobalBackgroundDoodles />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <StudyJourney />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <LofiProvider>
        <ReactLenis root options={{ lerp: 0.09, duration: 1.2, smoothWheel: true }}>
          <div className="relative min-h-screen overflow-x-hidden bg-paper text-ink selection:bg-indigo-sketch/20 selection:text-ink antialiased">
            {/* Interactive Sketch Pen Trail & Doodle Burst Cursor */}
            <SketchCursor />

            {/* Top Navigation */}
            <Navbar />

            {/* Main Content Sections with physical paper curtain edge */}
            <main className="relative z-10 w-full bg-paper rounded-b-[2.5rem] sm:rounded-b-[3.5rem] border-b-[2px] border-ink shadow-[0_25px_60px_-10px_rgba(32,32,31,0.22)] pb-0">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/certificates" element={<CertificatesPage />} />
                <Route path="/lifestyle" element={<LifestylePage />} />
                <Route path="/terminal" element={<TerminalPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>

            {/* Footer */}
            <Footer />
          </div>
        </ReactLenis>
      </LofiProvider>
    </BrowserRouter>
  );
}
