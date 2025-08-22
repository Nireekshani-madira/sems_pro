import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const IndustrySelector = ({ selectedIndustry, onIndustryChange }) => {
  const industries = [
    {
      id: 'tech-startups',
      name: 'Tech Startups',
      icon: 'Rocket',
      description: 'Rapid scaling & equity management',
      color: 'from-blue-500 to-purple-600',
      employees: '10-200',
      challenges: ['Rapid hiring', 'Equity tracking', 'Remote coordination']
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      icon: 'Building',
      description: 'Compliance & multi-location management',
      color: 'from-green-500 to-teal-600',
      employees: '500+',
      challenges: ['Compliance automation', 'Multi-location', 'Advanced reporting']
    },
    {
      id: 'remote-teams',
      name: 'Remote Teams',
      icon: 'Globe',
      description: 'Distributed workforce management',
      color: 'from-orange-500 to-red-600',
      employees: '25-500',
      challenges: ['Timezone coordination', 'Virtual collaboration', 'Performance tracking']
    },
    {
      id: 'hybrid-organizations',
      name: 'Hybrid Organizations',
      icon: 'Users',
      description: 'Flexible work policy management',
      color: 'from-purple-500 to-pink-600',
      employees: '50-1000',
      challenges: ['Flexible policies', 'Space management', 'Hybrid performance']
    }
  ];

  return (
    <section className="py-16 bg-muted">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
            Choose Your Industry
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Discover how SEMS Pro addresses the unique challenges of your industry with specialized features and proven methodologies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries?.map((industry) => (
            <div
              key={industry?.id}
              onClick={() => onIndustryChange(industry?.id)}
              className={`relative cursor-pointer group transition-all duration-300 ${
                selectedIndustry === industry?.id
                  ? 'transform scale-105 shadow-brand-lg'
                  : 'hover:transform hover:scale-102 hover:shadow-brand'
              }`}
            >
              <div className={`bg-gradient-to-br ${industry?.color} p-6 rounded-xl text-white relative overflow-hidden`}>
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 w-20 h-20 opacity-20">
                  <div className="w-full h-full border border-white/30 rounded-full transform translate-x-6 -translate-y-6"></div>
                </div>

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                      <Icon name={industry?.icon} size={24} color="white" />
                    </div>
                    {selectedIndustry === industry?.id && (
                      <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                        <Icon name="Check" size={16} color="currentColor" className="text-primary" />
                      </div>
                    )}
                  </div>

                  <h3 className="text-xl font-bold mb-2">{industry?.name}</h3>
                  <p className="text-white/90 text-sm mb-4">{industry?.description}</p>

                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Icon name="Users" size={14} color="white" />
                      <span className="text-xs text-white/80">{industry?.employees} employees</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {industry?.challenges?.slice(0, 2)?.map((challenge, index) => (
                        <span key={index} className="text-xs bg-white/20 px-2 py-1 rounded-full">
                          {challenge}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Selection Indicator */}
                {selectedIndustry === industry?.id && (
                  <div className="absolute inset-0 border-3 border-white rounded-xl pointer-events-none"></div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustrySelector;