import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const ComparisonMatrix = () => {
  const [selectedFeature, setSelectedFeature] = useState(null);

  const features = [
    {
      category: 'Core HR Management',
      items: [
        {
          name: 'Employee Database',
          techStartups: { available: true, level: 'standard', note: 'Basic profiles with equity tracking' },
          enterprise: { available: true, level: 'advanced', note: 'Complex hierarchies with custom fields' },
          remoteTeams: { available: true, level: 'standard', note: 'Timezone and location tracking' },
          hybridOrgs: { available: true, level: 'advanced', note: 'Work location preferences' }
        },
        {
          name: 'Leave Management',
          techStartups: { available: true, level: 'standard', note: 'Flexible PTO policies' },
          enterprise: { available: true, level: 'advanced', note: 'Complex approval workflows' },
          remoteTeams: { available: true, level: 'advanced', note: 'Timezone-aware scheduling' },
          hybridOrgs: { available: true, level: 'advanced', note: 'Location-based policies' }
        },
        {
          name: 'Performance Reviews',
          techStartups: { available: true, level: 'standard', note: 'Quarterly OKR tracking' },
          enterprise: { available: true, level: 'advanced', note: '360-degree reviews with analytics' },
          remoteTeams: { available: true, level: 'advanced', note: 'Outcome-based evaluations' },
          hybridOrgs: { available: true, level: 'advanced', note: 'Location-neutral metrics' }
        }
      ]
    },
    {
      category: 'Advanced Features',
      items: [
        {
          name: 'Compliance Automation',
          techStartups: { available: true, level: 'basic', note: 'Basic labor law compliance' },
          enterprise: { available: true, level: 'premium', note: 'SOX, GDPR, industry-specific' },
          remoteTeams: { available: true, level: 'standard', note: 'Multi-jurisdiction compliance' },
          hybridOrgs: { available: true, level: 'advanced', note: 'Flexible work compliance' }
        },
        {
          name: 'Analytics & Reporting',
          techStartups: { available: true, level: 'standard', note: 'Growth and scaling metrics' },
          enterprise: { available: true, level: 'premium', note: 'Executive dashboards with AI' },
          remoteTeams: { available: true, level: 'advanced', note: 'Collaboration and engagement metrics' },
          hybridOrgs: { available: true, level: 'advanced', note: 'Space utilization analytics' }
        },
        {
          name: 'Integration Capabilities',
          techStartups: { available: true, level: 'standard', note: 'Slack, GitHub, common tools' },
          enterprise: { available: true, level: 'premium', note: 'ERP, SSO, custom APIs' },
          remoteTeams: { available: true, level: 'advanced', note: 'Video platforms, project tools' },
          hybridOrgs: { available: true, level: 'advanced', note: 'Space booking, collaboration tools' }
        }
      ]
    },
    {
      category: 'Industry-Specific',
      items: [
        {
          name: 'Equity Management',
          techStartups: { available: true, level: 'premium', note: 'Stock options, vesting schedules' },
          enterprise: { available: true, level: 'basic', note: 'Basic equity tracking' },
          remoteTeams: { available: false, level: 'none', note: 'Not typically required' },
          hybridOrgs: { available: true, level: 'basic', note: 'Basic equity features' }
        },
        {
          name: 'Space Management',
          techStartups: { available: true, level: 'basic', note: 'Simple desk booking' },
          enterprise: { available: true, level: 'advanced', note: 'Multi-location space optimization' },
          remoteTeams: { available: false, level: 'none', note: 'Not applicable' },
          hybridOrgs: { available: true, level: 'premium', note: 'Advanced space analytics' }
        },
        {
          name: 'Remote Collaboration',
          techStartups: { available: true, level: 'advanced', note: 'Built for remote-first culture' },
          enterprise: { available: true, level: 'standard', note: 'Traditional with remote features' },
          remoteTeams: { available: true, level: 'premium', note: 'Specialized remote tools' },
          hybridOrgs: { available: true, level: 'advanced', note: 'Seamless office-remote integration' }
        }
      ]
    }
  ];

  const getLevelColor = (level) => {
    switch (level) {
      case 'premium': return 'text-purple-600 bg-purple-100';
      case 'advanced': return 'text-blue-600 bg-blue-100';
      case 'standard': return 'text-green-600 bg-green-100';
      case 'basic': return 'text-yellow-600 bg-yellow-100';
      case 'none': return 'text-gray-400 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getLevelIcon = (level) => {
    switch (level) {
      case 'premium': return 'Crown';
      case 'advanced': return 'Star';
      case 'standard': return 'Check';
      case 'basic': return 'Minus';
      case 'none': return 'X';
      default: return 'Help';
    }
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
            Feature Comparison Matrix
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Compare how SEMS Pro adapts its features to meet the specific needs of different industry types and organizational structures.
          </p>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-8 p-4 bg-muted rounded-lg">
          <div className="flex items-center space-x-2">
            <Icon name="Crown" size={16} className="text-purple-600" />
            <span className="text-sm font-medium">Premium</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Star" size={16} className="text-blue-600" />
            <span className="text-sm font-medium">Advanced</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Check" size={16} className="text-green-600" />
            <span className="text-sm font-medium">Standard</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Minus" size={16} className="text-yellow-600" />
            <span className="text-sm font-medium">Basic</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="X" size={16} className="text-gray-400" />
            <span className="text-sm font-medium">Not Available</span>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto">
          <div className="min-w-full bg-white rounded-xl shadow-brand overflow-hidden">
            {/* Header */}
            <div className="grid grid-cols-5 bg-gradient-to-r from-primary to-secondary text-white">
              <div className="p-4 font-semibold">Features</div>
              <div className="p-4 font-semibold text-center">Tech Startups</div>
              <div className="p-4 font-semibold text-center">Enterprise</div>
              <div className="p-4 font-semibold text-center">Remote Teams</div>
              <div className="p-4 font-semibold text-center">Hybrid Orgs</div>
            </div>

            {/* Feature Categories */}
            {features?.map((category, categoryIndex) => (
              <div key={categoryIndex}>
                {/* Category Header */}
                <div className="grid grid-cols-5 bg-muted border-b border-border">
                  <div className="p-4 font-semibold text-text-primary" colSpan={5}>
                    {category?.category}
                  </div>
                  <div className="col-span-4"></div>
                </div>

                {/* Feature Rows */}
                {category?.items?.map((feature, featureIndex) => (
                  <div
                    key={featureIndex}
                    className={`grid grid-cols-5 border-b border-border hover:bg-muted/50 transition-colors ${
                      selectedFeature === `${categoryIndex}-${featureIndex}` ? 'bg-primary/5' : ''
                    }`}
                    onClick={() => setSelectedFeature(
                      selectedFeature === `${categoryIndex}-${featureIndex}` 
                        ? null 
                        : `${categoryIndex}-${featureIndex}`
                    )}
                  >
                    <div className="p-4 font-medium text-text-primary cursor-pointer">
                      <div className="flex items-center space-x-2">
                        <span>{feature?.name}</span>
                        <Icon 
                          name={selectedFeature === `${categoryIndex}-${featureIndex}` ? "ChevronUp" : "ChevronDown"} 
                          size={16} 
                          className="text-text-secondary" 
                        />
                      </div>
                    </div>

                    {/* Tech Startups */}
                    <div className="p-4 text-center">
                      <div className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(feature?.techStartups?.level)}`}>
                        <Icon name={getLevelIcon(feature?.techStartups?.level)} size={12} />
                        <span className="capitalize">{feature?.techStartups?.level}</span>
                      </div>
                    </div>

                    {/* Enterprise */}
                    <div className="p-4 text-center">
                      <div className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(feature?.enterprise?.level)}`}>
                        <Icon name={getLevelIcon(feature?.enterprise?.level)} size={12} />
                        <span className="capitalize">{feature?.enterprise?.level}</span>
                      </div>
                    </div>

                    {/* Remote Teams */}
                    <div className="p-4 text-center">
                      <div className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(feature?.remoteTeams?.level)}`}>
                        <Icon name={getLevelIcon(feature?.remoteTeams?.level)} size={12} />
                        <span className="capitalize">{feature?.remoteTeams?.level}</span>
                      </div>
                    </div>

                    {/* Hybrid Organizations */}
                    <div className="p-4 text-center">
                      <div className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(feature?.hybridOrgs?.level)}`}>
                        <Icon name={getLevelIcon(feature?.hybridOrgs?.level)} size={12} />
                        <span className="capitalize">{feature?.hybridOrgs?.level}</span>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Expanded Details */}
                {selectedFeature && features?.[Math.floor(selectedFeature?.split('-')?.[0])]?.items?.[selectedFeature?.split('-')?.[1]] && (
                  <div className="grid grid-cols-5 bg-surface border-b border-border">
                    <div className="p-4 text-sm text-text-secondary font-medium">Details:</div>
                    <div className="p-4 text-sm text-text-secondary">
                      {features?.[Math.floor(selectedFeature?.split('-')?.[0])]?.items?.[selectedFeature?.split('-')?.[1]]?.techStartups?.note}
                    </div>
                    <div className="p-4 text-sm text-text-secondary">
                      {features?.[Math.floor(selectedFeature?.split('-')?.[0])]?.items?.[selectedFeature?.split('-')?.[1]]?.enterprise?.note}
                    </div>
                    <div className="p-4 text-sm text-text-secondary">
                      {features?.[Math.floor(selectedFeature?.split('-')?.[0])]?.items?.[selectedFeature?.split('-')?.[1]]?.remoteTeams?.note}
                    </div>
                    <div className="p-4 text-sm text-text-secondary">
                      {features?.[Math.floor(selectedFeature?.split('-')?.[0])]?.items?.[selectedFeature?.split('-')?.[1]]?.hybridOrgs?.note}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-text-secondary mb-6">
            Need a custom feature comparison for your specific requirements?
          </p>
          <button className="px-8 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition-colors flex items-center space-x-2 mx-auto">
            <Icon name="MessageSquare" size={18} />
            <span>Request Custom Comparison</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default ComparisonMatrix;