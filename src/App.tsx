/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import ExperienceEducation from './components/ExperienceEducation';
import Projects from './components/Projects';
import PublicationsCertifications from './components/PublicationsCertifications';
import Contact from './components/Contact';
import DotBackground from './components/DotBackground';

export default function App() {
  return (
    <DotBackground>
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <ExperienceEducation />
        <Projects />
        <PublicationsCertifications />
        <Contact />
      </main>
      
      <footer className="py-12 px-6 border-t border-white/5 text-center">
        <p className="text-gray-500 text-xs uppercase tracking-widest font-bold">
          © {new Date().getFullYear()} Mutpur Akhil Reddy. All rights reserved.
        </p>
      </footer>
    </DotBackground>
  );
}
