
import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Projects } from './components/Projects';
import { Process } from './components/Process';
import { Differentiator } from './components/Differentiator';
import { Footer } from './components/Footer';
import { AnnouncementBar } from './components/AnnouncementBar';
import { CustomCursor } from './components/CustomCursor';
import { Preloader } from './components/Preloader';
import { ScrollIndicator } from './components/ScrollIndicator';
import { AIAdvisor } from './components/AIAdvisor';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = 'hidden';
      window.scrollTo(0, 0);
    } else {
      document.body.style.overflow = '';
    }
  }, [isLoading]);

  return (
    <>
      <Preloader onComplete={() => setIsLoading(false)} />
      
      <div className={`antialiased selection:bg-blue-600 selection:text-white bg-white transition-opacity duration-1000 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
        {!isLoading && <CustomCursor />}
        {!isLoading && <ScrollIndicator />}
        {!isLoading && <AIAdvisor />}
        
        <header className="fixed top-0 left-0 right-0 z-50">
          <AnnouncementBar />
          <Navbar />
        </header>

        <main className="relative overflow-hidden">
          <Hero />
          <About />
          <Services />
          <Projects />
          <Process />
          <Differentiator />
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default App;
