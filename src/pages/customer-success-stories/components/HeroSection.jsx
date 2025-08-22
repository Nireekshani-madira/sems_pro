import React from 'react';
import Icon from '../../../components/AppIcon';

const HeroSection = () => {
  const stats = [
    { value: "500+", label: "Success Stories", icon: "Trophy" },
    { value: "75%", label: "Avg. Time Saved", icon: "Clock" },
    { value: "40pts", label: "Satisfaction Boost", icon: "TrendingUp" },
    { value: "6mo", label: "Avg. ROI Timeline", icon: "Target" }
  ];

  return (
    <section className="relative bg-gradient-to-br from-primary via-primary/95 to-secondary pt-24 pb-16 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-accent rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-secondary rounded-full blur-2xl"></div>
      </div>
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
            <Icon name="Users" size={16} color="white" />
            <span className="text-white/90 text-sm font-medium">Real Stories, Real Results</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Customer Success
            <span className="block text-accent">Stories</span>
          </h1>
          
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Discover how organizations across industries have transformed their HR operations with SEMS Pro, 
            achieving measurable results and empowering their teams to reach new heights.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {stats?.map((stat, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center border border-white/20">
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mx-auto mb-4">
                <Icon name={stat?.icon} size={24} color="white" />
              </div>
              <div className="text-3xl font-bold text-white mb-2">{stat?.value}</div>
              <div className="text-white/80 text-sm font-medium">{stat?.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;