import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import Loader from './components/Loader';

// Sections
import Hero from './sections/Hero';
import About from './sections/About';
import WhyChooseUs from './sections/WhyChooseUs';
import Trainers from './sections/Trainers';
import Transformations from './sections/Transformations';
import Testimonials from './sections/Testimonials';
import Gallery from './sections/Gallery';
import Memberships from './sections/Memberships';
import BMICalculator from './sections/BMICalculator';
import FAQ from './sections/FAQ';
import Contact from './sections/Contact';

function App() {
  const [loading, setLoading] = useState(true);

  // We can add a simple timeout to ensure the loader shows for a premium feel
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800); // 1.8 seconds loading screen
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && <Loader onLoadingComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <>
          <CustomCursor />
          <Navbar />
          
          <main>
            <Hero />
            <About />
            <WhyChooseUs />
            <Trainers />
            <Transformations />
            <Testimonials />
            <Gallery />
            <Memberships />
            <BMICalculator />
            <FAQ />
            <Contact />
          </main>

          <Footer />
        </>
      )}
    </>
  );
}

export default App;
