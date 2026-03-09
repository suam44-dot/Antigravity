import React from 'react';
import Hero from './components/Hero';
import Impact from './components/Impact';
import SelectedWorks from './components/SelectedWorks';
import Workflow from './components/Workflow';
import Footer from './components/Footer';

function App() {
  return (
    <div className="portfolio-app">
      <Hero />
      <Impact />
      <SelectedWorks />
      <Workflow />
      <Footer />
    </div>
  );
}

export default App;
