import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SolutionsPreview = () => {
  const [selectedSolution, setSelectedSolution] = useState('tech-startups');

  const solutions = [
    {
      id: 'tech-startups',
      title: 'Tech Startups',
      icon: 'Rocket',
      description: 'Scale your team rapidly with automated onboarding and performance tracking',
      features: [
        'Rapid scaling workflows',
        'Equity management integration',
        'Remote-first tools',
        'Performance-based reviews'
      ],
      stats: {
        companies: '200+',
        avgSize: '25-100',
        implementation: '3 days'
      },
      color: 'from-primary to-primary/80',
      bgColor: 'bg-primary/5',
      borderColor: 'border-primary/20',
      textColor: 'text-primary',
      structure: {
        title: 'Flat Hierarchy',
        description: 'Cross-functional teams with minimal management layers',
        visual: 'network'
      }
    },
    {
      id: 'enterprise',
      title: 'Enterprise',
      icon: 'Building2',
      description: 'Comprehensive HR management for large organizations with complex structures',
      features: [
        'Multi-location management',
        'Advanced compliance tools',
        'Custom approval workflows',
        'Executive dashboards'
      ],
      stats: {
        companies: '150+',
        avgSize: '500+',
        implementation: '2-4 weeks'
      },
      color: 'from-secondary to-secondary/80',
      bgColor: 'bg-secondary/5',
      borderColor: 'border-secondary/20',
      textColor: 'text-secondary',
      structure: {
        title: 'Hierarchical Structure',
        description: 'Multiple departments with clear reporting lines',
        visual: 'hierarchy'
      }
    },
    {
      id: 'remote-teams',
      title: 'Remote Teams',
      icon: 'Globe',
      description: 'Manage distributed workforce with digital-first HR processes',
      features: [
        'Global time zone support',
        'Digital document signing',
        'Virtual team building',
        'Async communication tools'
      ],
      stats: {
        companies: '300+',
        avgSize: '10-200',
        implementation: '1 week'
      },
      color: 'from-accent to-accent/80',
      bgColor: 'bg-accent/5',
      borderColor: 'border-accent/20',
      textColor: 'text-accent',
      structure: {
        title: 'Distributed Network',
        description: 'Global teams working across time zones',
        visual: 'distributed'
      }
    },
    {
      id: 'hybrid-organizations',
      title: 'Hybrid Organizations',
      icon: 'Shuffle',
      description: 'Balance in-office and remote work with flexible HR policies',
      features: [
        'Flexible work policies',
        'Office space management',
        'Hybrid meeting tools',
        'Location-based analytics'
      ],
      stats: {
        companies: '250+',
        avgSize: '50-300',
        implementation: '1-2 weeks'
      },
      color: 'from-success to-success/80',
      bgColor: 'bg-success/5',
      borderColor: 'border-success/20',
      textColor: 'text-success',
      structure: {
        title: 'Flexible Structure',
        description: 'Mix of in-office and remote work arrangements',
        visual: 'hybrid'
      }
    }
  ];

  const currentSolution = solutions?.find(s => s?.id === selectedSolution);

  const renderStructureVisual = (visual) => {
    const baseClasses = "w-4 h-4 rounded-full";
    
    switch (visual) {
      case 'network':
        return (
          <div className="flex items-center justify-center space-x-2">
            <div className={`${baseClasses} ${currentSolution?.bgColor} border-2 ${currentSolution?.borderColor}`}></div>
            <div className="w-6 h-0.5 bg-border"></div>
            <div className={`${baseClasses} ${currentSolution?.bgColor} border-2 ${currentSolution?.borderColor}`}></div>
            <div className="w-6 h-0.5 bg-border"></div>
            <div className={`${baseClasses} ${currentSolution?.bgColor} border-2 ${currentSolution?.borderColor}`}></div>
          </div>
        );
      case 'hierarchy':
        return (
          <div className="flex flex-col items-center space-y-2">
            <div className={`${baseClasses} ${currentSolution?.bgColor} border-2 ${currentSolution?.borderColor}`}></div>
            <div className="w-0.5 h-4 bg-border"></div>
            <div className="flex space-x-4">
              <div className={`${baseClasses} ${currentSolution?.bgColor} border-2 ${currentSolution?.borderColor}`}></div>
              <div className={`${baseClasses} ${currentSolution?.bgColor} border-2 ${currentSolution?.borderColor}`}></div>
            </div>
          </div>
        );
      case 'distributed':
        return (
          <div className="grid grid-cols-3 gap-2">
            {[...Array(6)]?.map((_, i) => (
              <div key={i} className={`${baseClasses} ${currentSolution?.bgColor} border-2 ${currentSolution?.borderColor}`}></div>
            ))}
          </div>
        );
      case 'hybrid':
        return (
          <div className="flex items-center space-x-2">
            <div className="flex flex-col space-y-1">
              <div className={`${baseClasses} ${currentSolution?.bgColor} border-2 ${currentSolution?.borderColor}`}></div>
              <div className={`${baseClasses} ${currentSolution?.bgColor} border-2 ${currentSolution?.borderColor}`}></div>
            </div>
            <div className="w-6 h-0.5 bg-border"></div>
            <div className="flex flex-col space-y-1">
              <div className={`${baseClasses} bg-muted border-2 border-border`}></div>
              <div className={`${baseClasses} bg-muted border-2 border-border`}></div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-background to-muted/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full text-sm font-medium border border-secondary/20 mb-6">
            <Icon name="Target" size={16} />
            <span>Industry Solutions</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-text-primary mb-6">
            Tailored for your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent">
              industry & structure
            </span>
          </h2>
          
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Every organization is unique. Our solutions adapt to your specific industry needs, 
            company size, and organizational structure.
          </p>
        </div>

        {/* Solution Selector */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {solutions?.map((solution) => (
            <button
              key={solution?.id}
              onClick={() => setSelectedSolution(solution?.id)}
              className={`p-6 rounded-xl border-2 transition-all duration-300 text-left ${
                selectedSolution === solution?.id
                  ? `${solution?.borderColor} ${solution?.bgColor} shadow-brand`
                  : 'border-border bg-white hover:border-border/60 hover:shadow-subtle'
              }`}
            >
              <div className="flex items-center space-x-3 mb-3">
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${solution?.color} flex items-center justify-center`}>
                  <Icon name={solution?.icon} size={20} color="white" />
                </div>
                <h3 className="font-semibold text-text-primary">{solution?.title}</h3>
              </div>
              <p className="text-sm text-text-secondary">{solution?.description}</p>
            </button>
          ))}
        </div>

        {/* Selected Solution Details */}
        <div className="bg-white rounded-2xl shadow-brand-lg border border-border overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-0">
            {/* Left Content */}
            <div className="p-8 lg:p-12">
              <div className="flex items-center space-x-4 mb-6">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${currentSolution?.color} flex items-center justify-center shadow-brand`}>
                  <Icon name={currentSolution?.icon} size={28} color="white" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-text-primary">{currentSolution?.title}</h3>
                  <p className="text-text-secondary">{currentSolution?.description}</p>
                </div>
              </div>

              {/* Features */}
              <div className="space-y-4 mb-8">
                <h4 className="text-lg font-semibold text-text-primary">Key Features</h4>
                <div className="space-y-3">
                  {currentSolution?.features?.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className={`w-5 h-5 rounded-full ${currentSolution?.bgColor} flex items-center justify-center`}>
                        <Icon name="Check" size={12} className={currentSolution?.textColor} />
                      </div>
                      <span className="text-text-secondary">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-2xl font-bold text-text-primary">{currentSolution?.stats?.companies}</div>
                  <div className="text-sm text-text-secondary">Companies</div>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-2xl font-bold text-text-primary">{currentSolution?.stats?.avgSize}</div>
                  <div className="text-sm text-text-secondary">Avg Size</div>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-2xl font-bold text-text-primary">{currentSolution?.stats?.implementation}</div>
                  <div className="text-sm text-text-secondary">Setup Time</div>
                </div>
              </div>

              {/* CTA */}
              <Button variant="default" size="lg" fullWidth asChild>
                <Link to="/solutions-by-industry">
                  <Icon name="ArrowRight" size={20} className="mr-2" />
                  Explore {currentSolution?.title} Solutions
                </Link>
              </Button>
            </div>

            {/* Right Content - Structure Visualization */}
            <div className={`p-8 lg:p-12 ${currentSolution?.bgColor} border-l border-border`}>
              <div className="space-y-8">
                <div>
                  <h4 className="text-lg font-semibold text-text-primary mb-2">
                    Organizational Structure
                  </h4>
                  <h5 className={`text-xl font-bold ${currentSolution?.textColor} mb-3`}>
                    {currentSolution?.structure?.title}
                  </h5>
                  <p className="text-text-secondary mb-6">
                    {currentSolution?.structure?.description}
                  </p>
                </div>

                {/* Visual Representation */}
                <div className="flex items-center justify-center py-12">
                  {renderStructureVisual(currentSolution?.structure?.visual)}
                </div>

                {/* Benefits */}
                <div className={`p-6 bg-white/50 rounded-xl border ${currentSolution?.borderColor}`}>
                  <div className="flex items-center space-x-3 mb-4">
                    <Icon name="Lightbulb" size={20} className={currentSolution?.textColor} />
                    <h5 className="font-semibold text-text-primary">Perfect For</h5>
                  </div>
                  <p className="text-sm text-text-secondary">
                    Organizations looking to optimize their {currentSolution?.title?.toLowerCase()} 
                    structure with intelligent HR automation and data-driven insights.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center space-x-2 bg-muted px-6 py-3 rounded-full mb-6">
            <Icon name="Users" size={16} className="text-primary" />
            <span className="text-text-secondary">
              <strong className="text-text-primary">1000+</strong> companies across all industries
            </span>
          </div>
          
          <Button variant="outline" size="lg" asChild>
            <Link to="/demo-request-qualification">
              <Icon name="Calendar" size={20} className="mr-2" />
              Schedule Industry-Specific Demo
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default SolutionsPreview;