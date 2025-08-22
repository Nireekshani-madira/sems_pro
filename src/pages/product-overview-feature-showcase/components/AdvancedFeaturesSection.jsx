import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const AdvancedFeaturesSection = () => {
  const [expandedFeature, setExpandedFeature] = useState(null);

  const advancedFeatures = [
    {
      id: 'ai-automation',
      title: 'AI-Powered Workflow Automation',
      subtitle: 'Intelligent Process Optimization',
      description: 'Advanced machine learning algorithms that learn from your organization\'s patterns to automate complex HR workflows and decision-making processes.',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop',
      icon: 'Bot',
      capabilities: [
        'Smart document processing with 99.5% accuracy',
        'Predictive employee lifecycle management',
        'Automated compliance monitoring and alerts',
        'Intelligent task prioritization and routing'
      ],
      metrics: {
        automation: '92%',
        accuracy: '99.5%',
        efficiency: '340%'
      },
      techSpecs: {
        'AI Models': 'GPT-4, Custom NLP Models',
        'Processing Speed': '< 2 seconds per document',
        'Learning Capability': 'Continuous improvement',
        'Integration': 'API-first architecture'
      }
    },
    {
      id: 'predictive-analytics',
      title: 'Predictive Analytics Engine',
      subtitle: 'Data-Driven Workforce Insights',
      description: 'Harness the power of advanced analytics to predict employee behavior, identify retention risks, and optimize workforce planning with unprecedented accuracy.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
      icon: 'TrendingUp',
      capabilities: [
        'Employee turnover prediction with 87% accuracy',
        'Performance trend analysis and forecasting',
        'Skill gap identification and planning',
        'Compensation benchmarking and optimization'
      ],
      metrics: {
        accuracy: '87%',
        insights: '150+',
        prediction: '6 months'
      },
      techSpecs: {
        'Data Sources': '50+ HR and business systems',
        'Analytics Models': 'Machine Learning, Statistical',
        'Reporting': 'Real-time dashboards',
        'Predictions': 'Up to 12 months ahead'
      }
    },
    {
      id: 'intelligent-matching',
      title: 'Intelligent Resource Matching',
      subtitle: 'Optimal Team Composition',
      description: 'AI-driven algorithms that analyze skills, experience, and team dynamics to create optimal project teams and identify the best candidates for roles.',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
      icon: 'Users',
      capabilities: [
        'Skills-based project team formation',
        'Cultural fit assessment and matching',
        'Workload balancing across teams',
        'Succession planning recommendations'
      ],
      metrics: {
        matching: '94%',
        satisfaction: '4.8/5',
        productivity: '45%'
      },
      techSpecs: {
        'Matching Algorithm': 'Multi-factor optimization',
        'Skill Database': '500+ skills tracked',
        'Team Analysis': 'Real-time dynamics',
        'Success Rate': '94% optimal matches'
      }
    }
  ];

  const toggleFeature = (featureId) => {
    setExpandedFeature(expandedFeature === featureId ? null : featureId);
  };

  return (
    <section className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-accent/10 text-accent rounded-full px-4 py-2 mb-4">
            <Icon name="Zap" size={16} />
            <span className="text-sm font-medium">Advanced Features</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
            Next-Generation HR Intelligence
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Cutting-edge AI and machine learning capabilities that differentiate SEMS Pro 
            from traditional HRMS solutions and drive strategic business outcomes.
          </p>
        </div>

        {/* Features Grid */}
        <div className="space-y-8">
          {advancedFeatures?.map((feature, index) => (
            <div key={feature?.id} className="bg-white rounded-2xl shadow-brand-lg overflow-hidden">
              <div className="grid lg:grid-cols-2 gap-0">
                {/* Content Side */}
                <div className={`p-8 lg:p-12 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                      <Icon name={feature?.icon} size={24} className="text-accent" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-text-primary">{feature?.title}</h3>
                      <p className="text-text-secondary">{feature?.subtitle}</p>
                    </div>
                  </div>

                  <p className="text-text-secondary mb-8 leading-relaxed">
                    {feature?.description}
                  </p>

                  {/* Key Capabilities */}
                  <div className="mb-8">
                    <h4 className="font-semibold text-text-primary mb-4">Key Capabilities</h4>
                    <div className="space-y-3">
                      {feature?.capabilities?.map((capability, capIndex) => (
                        <div key={capIndex} className="flex items-start space-x-3">
                          <div className="w-5 h-5 bg-accent/10 rounded-full flex items-center justify-center mt-0.5">
                            <Icon name="Sparkles" size={12} className="text-accent" />
                          </div>
                          <span className="text-text-secondary">{capability}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Performance Metrics */}
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    {Object.entries(feature?.metrics)?.map(([key, value]) => (
                      <div key={key} className="text-center p-4 bg-muted rounded-lg">
                        <div className="text-2xl font-bold text-accent">{value}</div>
                        <div className="text-sm text-text-secondary capitalize">{key}</div>
                      </div>
                    ))}
                  </div>

                  {/* Expandable Technical Specs */}
                  <button
                    onClick={() => toggleFeature(feature?.id)}
                    className="flex items-center space-x-2 text-primary hover:text-primary/80 transition-brand"
                  >
                    <span className="font-medium">Technical Specifications</span>
                    <Icon 
                      name="ChevronDown" 
                      size={16} 
                      className={`transition-transform ${expandedFeature === feature?.id ? 'rotate-180' : ''}`} 
                    />
                  </button>

                  {expandedFeature === feature?.id && (
                    <div className="mt-4 p-4 bg-muted rounded-lg animate-slide-up">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {Object.entries(feature?.techSpecs)?.map(([spec, value]) => (
                          <div key={spec} className="flex flex-col">
                            <span className="text-sm font-medium text-text-primary">{spec}</span>
                            <span className="text-sm text-text-secondary">{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Image Side */}
                <div className={`relative ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="aspect-square lg:aspect-auto lg:h-full overflow-hidden">
                    <Image
                      src={feature?.image}
                      alt={feature?.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent"></div>
                  </div>
                  
                  {/* Floating Badge */}
                  <div className="absolute top-6 right-6 bg-accent text-white px-3 py-1 rounded-full text-sm font-medium shadow-brand">
                    AI-Powered
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-2xl shadow-brand-lg p-8 lg:p-12">
            <h3 className="text-2xl font-bold text-text-primary mb-4">
              Ready to Experience Advanced HR Intelligence?
            </h3>
            <p className="text-text-secondary mb-8 max-w-2xl mx-auto">
              See how these advanced features can transform your HR operations and drive strategic business outcomes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-3 bg-accent text-white rounded-lg font-medium hover:bg-accent/90 transition-brand flex items-center justify-center space-x-2">
                <Icon name="Calendar" size={20} />
                <span>Schedule Technical Demo</span>
              </button>
              <button className="px-8 py-3 border border-border text-text-primary rounded-lg font-medium hover:bg-muted transition-brand flex items-center justify-center space-x-2">
                <Icon name="Download" size={20} />
                <span>Download Technical Specs</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdvancedFeaturesSection;