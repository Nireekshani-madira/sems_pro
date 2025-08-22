import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import IndustryHero from './components/IndustryHero';
import IndustrySelector from './components/IndustrySelector';
import IndustryDetails from './components/IndustryDetails';
import ImplementationTimeline from './components/ImplementationTimeline';
import ComparisonMatrix from './components/ComparisonMatrix';
import IndustryTestimonials from './components/IndustryTestimonials';
import GetStartedCTA from './components/GetStartedCTA';

const SolutionsByIndustry = () => {
  const [selectedIndustry, setSelectedIndustry] = useState('tech-startups');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleIndustryChange = (industryId) => {
    setSelectedIndustry(industryId);
    // Smooth scroll to industry details
    setTimeout(() => {
      const detailsSection = document.getElementById('industry-details');
      if (detailsSection) {
        detailsSection?.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <IndustryHero />
      
      {/* Industry Selector */}
      <IndustrySelector 
        selectedIndustry={selectedIndustry}
        onIndustryChange={handleIndustryChange}
      />
      
      {/* Industry Details */}
      <div id="industry-details">
        <IndustryDetails selectedIndustry={selectedIndustry} />
      </div>
      
      {/* Implementation Timeline */}
      <ImplementationTimeline selectedIndustry={selectedIndustry} />
      
      {/* Comparison Matrix */}
      <ComparisonMatrix />
      
      {/* Industry Testimonials */}
      <IndustryTestimonials selectedIndustry={selectedIndustry} />
      
      {/* Get Started CTA */}
      <GetStartedCTA selectedIndustry={selectedIndustry} />
    </div>
  );
};

export default SolutionsByIndustry;