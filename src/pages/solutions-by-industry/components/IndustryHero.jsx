import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Link } from 'react-router-dom';

const IndustryHero = () => {
  return (
    <section className="relative bg-gradient-to-br from-primary via-primary/95 to-secondary pt-24 pb-16 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 border border-white/20 rounded-full"></div>
        <div className="absolute top-40 right-20 w-24 h-24 border border-white/20 rounded-full"></div>
        <div className="absolute bottom-20 left-1/4 w-16 h-16 border border-white/20 rounded-full"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
              <Icon name="Building2" size={24} color="white" />
            </div>
            <span className="text-white/80 text-sm font-medium tracking-wide uppercase">Industry Solutions</span>
          </div>

          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Tailored HR Solutions for
            <span className="block text-accent font-accent"> Every Industry</span>
          </h1>

          <p className="text-xl text-white/90 mb-8 leading-relaxed max-w-3xl mx-auto">
            From fast-growing startups to established enterprises, SEMS Pro adapts to your industry's unique workforce challenges with specialized features and proven methodologies.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Button variant="secondary" size="lg" asChild>
              <Link to="/demo-request-qualification">
                <Icon name="Calendar" size={20} className="mr-2" />
                Schedule Industry Demo
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="bg-white/10 border-white/30 text-white hover:bg-white/20">
              <Icon name="Download" size={20} className="mr-2" />
              Industry Comparison Guide
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-12 pt-8 border-t border-white/20">
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-1">500+</div>
              <div className="text-white/80 text-sm">Companies Served</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-1">15+</div>
              <div className="text-white/80 text-sm">Industries</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-1">98%</div>
              <div className="text-white/80 text-sm">Implementation Success</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-1">45%</div>
              <div className="text-white/80 text-sm">Average Time Savings</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustryHero;