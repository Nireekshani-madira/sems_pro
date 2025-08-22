import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CoreModulesSection = () => {
  const [hoveredModule, setHoveredModule] = useState(null);

  const modules = [
    {
      id: 'employee-management',
      title: 'Employee Management',
      icon: 'Users',
      description: 'Centralized employee database with smart profiles',
      features: [
        'Digital employee profiles',
        'Organizational chart builder',
        'Role & permission management',
        'Employee lifecycle tracking'
      ],
      color: 'from-primary to-primary/80',
      bgColor: 'bg-primary/5',
      borderColor: 'border-primary/20',
      textColor: 'text-primary'
    },
    {
      id: 'leave-management',
      title: 'Leave Management',
      icon: 'Calendar',
      description: 'Automated leave tracking and approval workflows',
      features: [
        'Smart leave calculations',
        'Automated approval workflows',
        'Team calendar integration',
        'Leave balance tracking'
      ],
      color: 'from-secondary to-secondary/80',
      bgColor: 'bg-secondary/5',
      borderColor: 'border-secondary/20',
      textColor: 'text-secondary'
    },
    {
      id: 'performance-tracking',
      title: 'Performance Tracking',
      icon: 'Target',
      description: 'Data-driven performance insights and reviews',
      features: [
        '360-degree feedback system',
        'Goal setting & tracking',
        'Performance analytics',
        'Review cycle automation'
      ],
      color: 'from-accent to-accent/80',
      bgColor: 'bg-accent/5',
      borderColor: 'border-accent/20',
      textColor: 'text-accent'
    },
    {
      id: 'project-allocation',
      title: 'Project Allocation',
      icon: 'Briefcase',
      description: 'Intelligent resource allocation and project tracking',
      features: [
        'Resource capacity planning',
        'Project timeline tracking',
        'Skill-based assignments',
        'Workload optimization'
      ],
      color: 'from-success to-success/80',
      bgColor: 'bg-success/5',
      borderColor: 'border-success/20',
      textColor: 'text-success'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-muted/30 to-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium border border-primary/20 mb-6">
            <Icon name="Layers" size={16} />
            <span>Core Modules</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-text-primary mb-6">
            Everything you need to manage your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              workforce intelligently
            </span>
          </h2>
          
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Our integrated modules work seamlessly together to provide a complete HR management solution 
            that grows with your organization.
          </p>
        </div>

        {/* Interactive Module Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {modules?.map((module) => (
            <div
              key={module.id}
              className={`relative p-8 rounded-2xl border-2 transition-all duration-500 cursor-pointer group ${
                hoveredModule === module.id
                  ? `${module.borderColor} ${module.bgColor} shadow-brand-lg scale-105`
                  : 'border-border bg-white hover:border-border/60 hover:shadow-brand'
              }`}
              onMouseEnter={() => setHoveredModule(module.id)}
              onMouseLeave={() => setHoveredModule(null)}
            >
              {/* Module Header */}
              <div className="flex items-start space-x-4 mb-6">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${module.color} flex items-center justify-center shadow-brand group-hover:scale-110 transition-transform`}>
                  <Icon name={module.icon} size={28} color="white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-text-primary mb-2 group-hover:text-primary transition-colors">
                    {module.title}
                  </h3>
                  <p className="text-text-secondary">
                    {module.description}
                  </p>
                </div>
              </div>

              {/* Features List */}
              <div className={`space-y-3 transition-all duration-500 ${
                hoveredModule === module.id ? 'opacity-100 max-h-96' : 'opacity-70 max-h-32 overflow-hidden'
              }`}>
                {module.features?.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                      hoveredModule === module.id ? module.bgColor : 'bg-muted'
                    }`}>
                      <Icon 
                        name="Check" 
                        size={12} 
                        className={hoveredModule === module.id ? module.textColor : 'text-text-secondary'} 
                      />
                    </div>
                    <span className={`text-sm ${
                      hoveredModule === module.id ? 'text-text-primary font-medium' : 'text-text-secondary'
                    }`}>
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              {/* Hover Indicator */}
              <div className={`absolute top-4 right-4 transition-all duration-300 ${
                hoveredModule === module.id ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
              }`}>
                <div className={`w-8 h-8 rounded-full ${module.bgColor} flex items-center justify-center`}>
                  <Icon name="ArrowUpRight" size={16} className={module.textColor} />
                </div>
              </div>

              {/* Background Pattern */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-transparent via-transparent to-white/5 pointer-events-none"></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4">
            <Button variant="default" size="lg" asChild>
              <Link to="/product-overview-feature-showcase">
                <Icon name="Eye" size={20} className="mr-2" />
                Explore All Features
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/demo-request-qualification">
                <Icon name="Play" size={20} className="mr-2" />
                See It In Action
              </Link>
            </Button>
          </div>
          
          <p className="text-sm text-text-secondary mt-4">
            <Icon name="Sparkles" size={14} className="inline mr-1" />
            All modules include advanced analytics and automation features
          </p>
        </div>
      </div>
    </section>
  );
};

export default CoreModulesSection;