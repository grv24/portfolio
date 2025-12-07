import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from './components/Hero';
import Resume from './components/Resume';
import './App.css';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Refresh ScrollTrigger on load to ensure proper calculations
    ScrollTrigger.refresh();
  }, []);

  const handleViewResume = () => {
    // Trigger PDF download/print dialog
    window.print();
  };

  return (
    <div className="relative overflow-hidden">
      <main>
        {/* Hero section - hidden in print mode */}
        <div className="no-print">
          <Hero onViewResume={handleViewResume} />
        </div>
        
        {/* Resume component for PDF download - positioned off-screen, visible in print */}
        <div 
          style={{ 
            position: 'absolute', 
            left: '-9999px', 
            top: '-9999px',
          }} 
          className="print-resume-container"
          aria-hidden="true"
        >
          <Resume />
        </div>
      </main>
    </div>
  );
}

export default App;
