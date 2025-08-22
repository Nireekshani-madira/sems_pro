import React from 'react';
import Icon from '../../../components/AppIcon';


const ResourceHero = ({ onSearchChange, searchQuery }) => {
  return (
    <section className="bg-gradient-to-br from-primary via-primary/95 to-secondary pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <div className="flex items-center justify-center mb-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-full p-4">
              <Icon name="BookOpen" size={32} color="white" />
            </div>
          </div>
          
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6 font-accent">
            HR Knowledge Hub
          </h1>
          
          <p className="text-xl text-white/90 mb-8 leading-relaxed">
            Your comprehensive resource center for HR transformation, best practices, and strategic workforce insights. 
            Access expert guides, tools, and community knowledge to elevate your HR operations.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Icon name="Search" size={20} color="rgb(107 114 128)" />
              </div>
              <input
                type="text"
                placeholder="Search resources, guides, tools..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e?.target?.value)}
                className="w-full pl-12 pr-4 py-4 bg-white rounded-xl border-0 shadow-brand-lg text-text-primary placeholder-text-tertiary focus:ring-2 focus:ring-accent focus:outline-none text-lg"
              />
            </div>
          </div>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-1">150+</div>
              <div className="text-white/80 text-sm">Resources</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-1">25+</div>
              <div className="text-white/80 text-sm">Video Guides</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-1">12</div>
              <div className="text-white/80 text-sm">Interactive Tools</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-1">5K+</div>
              <div className="text-white/80 text-sm">Community Members</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResourceHero;