import React from 'react';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import CoreModulesSection from './components/CoreModulesSection';
import AdvancedFeaturesSection from './components/AdvancedFeaturesSection';
import IntegrationHubSection from './components/IntegrationHubSection';
import MobileExperienceSection from './components/MobileExperienceSection';
import ComparisonSection from './components/ComparisonSection';
import CTASection from './components/CTASection';

const ProductOverviewFeatureShowcase = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        <HeroSection />
        <CoreModulesSection />
        <AdvancedFeaturesSection />
        <IntegrationHubSection />
        <MobileExperienceSection />
        <ComparisonSection />
        <CTASection />
      </main>
    </div>
  );
};

export default ProductOverviewFeatureShowcase;