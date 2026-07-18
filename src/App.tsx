import Navbar from './components/Navbar';
import ScrollIndicator from './components/ScrollIndicator';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative bg-bg-dark text-gray-300 min-h-screen">
      {/* Scroll Progress Bar */}
      <ScrollIndicator />

      {/* Navigation Header */}
      <Navbar />

      {/* Page Sections */}
      <main>
        <Hero />
        <About />
        <Education />
        <Experience />
        <Projects />
        <Skills />
        <Certifications />
        <Achievements />
        <Contact />
      </main>

      {/* Footer Details */}
      <Footer />
    </div>
  );
}
