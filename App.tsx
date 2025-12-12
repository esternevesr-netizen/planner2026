import React from 'react';
import UrgencyBar from './components/UrgencyBar';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import Objections from './components/Objections';
import Showcase from './components/Showcase';
import LifestyleDivider from './components/LifestyleDivider';
import Covers from './components/Covers';
import Comparison from './components/Comparison';
import Offer from './components/Offer';
import Guarantee from './components/Guarantee';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="flex flex-col items-center overflow-x-hidden w-full">
      <UrgencyBar />
      <main className="w-full max-w-5xl bg-offwhite shadow-2xl min-h-screen relative border-x border-gold/30 my-0 md:my-8">
        <Hero />
        <ProblemSection />
        <Objections />
        <Showcase />
        <LifestyleDivider />
        <Covers />
        <Comparison />
        <Offer />
        <Guarantee />
        <FAQ />
        <Footer />
      </main>
    </div>
  );
};

export default App;