import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Problem } from './components/Problem';
import { Process } from './components/Process';
import { Manifesto } from './components/Manifesto';
import { Services } from './components/Services';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background text-mist relative selection:bg-orange selection:text-background">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Process />
        <Manifesto />
        <Services />
      </main>
      <Footer />
    </div>
  );
}

export default App;
