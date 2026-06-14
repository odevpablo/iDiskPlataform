import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Cases from './components/Cases';
import StorageCalculator from './components/StorageCalculator';
import SecuritySection from './components/SecuritySection';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

export default function App() {
  const handleSelectService = () => {
    // Scroll smoothly to calculator section
    const calcElement = document.getElementById('calculator');
    if (calcElement) {
      calcElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features onSelectService={handleSelectService} />
        <Cases />
        <StorageCalculator />
        <SecuritySection />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
