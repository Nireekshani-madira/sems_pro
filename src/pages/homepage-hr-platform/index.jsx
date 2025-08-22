import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import MetricsBar from './components/MetricsBar';
import CoreModulesSection from './components/CoreModulesSection';
import CustomerSuccessCarousel from './components/CustomerSuccessCarousel';
import SolutionsPreview from './components/SolutionsPreview';
import SmartNavigation from './components/SmartNavigation';

const HomepageHRPlatform = () => {
  return (
    <>
      <Helmet>
        <title>SEMS Pro - Transform HR from Administrative Burden to Strategic Advantage</title>
        <meta 
          name="description" 
          content="SEMS Pro empowers organizations with intelligent HR automation, workforce analytics, and data-driven insights. Join 500+ growing companies transforming their people operations." 
        />
        <meta name="keywords" content="HR management, workforce analytics, employee management, performance tracking, HR automation, SEMS Pro" />
        <meta property="og:title" content="SEMS Pro - Intelligent HR Management Platform" />
        <meta property="og:description" content="Transform your HR operations with intelligent automation and strategic workforce insights. Trusted by 500+ growing companies." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://semspro.com/homepage-hr-platform" />
        <link rel="canonical" href="https://semspro.com/homepage-hr-platform" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="relative">
          {/* Hero Section */}
          <HeroSection />
          
          {/* Metrics Bar */}
          <MetricsBar />
          
          {/* Core Modules Section */}
          <CoreModulesSection />
          
          {/* Customer Success Carousel */}
          <CustomerSuccessCarousel />
          
          {/* Solutions Preview */}
          <SolutionsPreview />
          
          {/* Smart Navigation */}
          <SmartNavigation />
        </main>

        {/* Footer */}
        <footer className="bg-primary text-white py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Company Info */}
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-lg">S</span>
                  </div>
                  <div>
                    <div className="text-xl font-bold">SEMS Pro</div>
                    <div className="text-white/80 text-sm">HR Intelligence</div>
                  </div>
                </div>
                <p className="text-white/80 text-sm">
                  Transforming HR from administrative burden to strategic advantage with intelligent automation and data-driven insights.
                </p>
              </div>

              {/* Quick Links */}
              <div className="space-y-4">
                <h4 className="font-semibold text-lg">Platform</h4>
                <div className="space-y-2 text-sm">
                  <div><a href="/product-overview-feature-showcase" className="text-white/80 hover:text-white transition-colors">Features</a></div>
                  <div><a href="/solutions-by-industry" className="text-white/80 hover:text-white transition-colors">Solutions</a></div>
                  <div><a href="/demo-request-qualification" className="text-white/80 hover:text-white transition-colors">Demo</a></div>
                  <div><a href="/resource-center-knowledge-hub" className="text-white/80 hover:text-white transition-colors">Resources</a></div>
                </div>
              </div>

              {/* Support */}
              <div className="space-y-4">
                <h4 className="font-semibold text-lg">Support</h4>
                <div className="space-y-2 text-sm">
                  <div><a href="#" className="text-white/80 hover:text-white transition-colors">Help Center</a></div>
                  <div><a href="#" className="text-white/80 hover:text-white transition-colors">Documentation</a></div>
                  <div><a href="#" className="text-white/80 hover:text-white transition-colors">Community</a></div>
                  <div><a href="#" className="text-white/80 hover:text-white transition-colors">Contact Us</a></div>
                </div>
              </div>

              {/* Contact */}
              <div className="space-y-4">
                <h4 className="font-semibold text-lg">Get Started</h4>
                <div className="space-y-3">
                  <div className="text-sm text-white/80">
                    Ready to transform your HR operations?
                  </div>
                  <div className="space-y-2">
                    <a 
                      href="/demo-request-qualification" 
                      className="block w-full bg-white text-primary px-4 py-2 rounded-lg text-sm font-medium text-center hover:bg-white/90 transition-colors"
                    >
                      Start Free Trial
                    </a>
                    <a 
                      href="/demo-request-qualification" 
                      className="block w-full border border-white/20 text-white px-4 py-2 rounded-lg text-sm font-medium text-center hover:bg-white/10 transition-colors"
                    >
                      Schedule Demo
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
              <div className="text-white/80 text-sm">
                © {new Date()?.getFullYear()} SEMS Pro. All rights reserved.
              </div>
              <div className="flex items-center space-x-6 mt-4 md:mt-0">
                <a href="#" className="text-white/80 hover:text-white text-sm transition-colors">Privacy Policy</a>
                <a href="#" className="text-white/80 hover:text-white text-sm transition-colors">Terms of Service</a>
                <a href="#" className="text-white/80 hover:text-white text-sm transition-colors">Security</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default HomepageHRPlatform;