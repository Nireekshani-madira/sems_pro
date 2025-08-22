import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const CoreModulesSection = () => {
  const [activeModule, setActiveModule] = useState('employee');

  const modules = {
    employee: {
      title: 'Employee Management',
      subtitle: 'Automated Onboarding & Profile Management',
      description: 'Streamline your entire employee lifecycle from hire to retire with intelligent automation and personalized workflows.',
      image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&h=400&fit=crop',
      features: [
        'Automated onboarding workflows',
        'Digital document management',
        'Role-based access control',
        'Employee self-service portal'
      ],
      metrics: {
        timeSaved: '75%',
        errorReduction: '90%',
        satisfaction: '4.8/5'
      }
    },
    leave: {
      title: 'Leave Management',
      subtitle: 'Intelligent Approval Routing & Calendar Integration',
      description: 'Smart leave management with automated approvals, conflict detection, and seamless calendar synchronization.',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
      features: [
        'Smart approval workflows',
        'Calendar integration',
        'Conflict detection',
        'Mobile leave requests'
      ],
      metrics: {
        timeSaved: '80%',
        errorReduction: '95%',
        satisfaction: '4.9/5'
      }
    },
    performance: {
      title: 'Performance Tracking',
      subtitle: 'Predictive Analytics & Team Insights',
      description: 'Data-driven performance management with predictive analytics, goal tracking, and comprehensive team insights.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
      features: [
        'Predictive performance analytics',
        'Goal tracking & OKRs',
        'Peer feedback system',
        'Performance trend analysis'
      ],
      metrics: {
        timeSaved: '70%',
        errorReduction: '85%',
        satisfaction: '4.7/5'
      }
    },
    project: {
      title: 'Project Allocation',
      subtitle: 'Resource Optimization & Workload Balance',
      description: 'Optimize resource allocation with AI-powered project matching and real-time workload balancing.',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
      features: [
        'AI-powered resource matching',
        'Workload balancing',
        'Skill-based assignments',
        'Project timeline optimization'
      ],
      metrics: {
        timeSaved: '65%',
        errorReduction: '80%',
        satisfaction: '4.6/5'
      }
    }
  };

  const moduleIcons = {
    employee: 'Users',
    leave: 'Calendar',
    performance: 'TrendingUp',
    project: 'Briefcase'
  };

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary rounded-full px-4 py-2 mb-4">
            <Icon name="Layers" size={16} />
            <span className="text-sm font-medium">Core Modules</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
            Comprehensive HR Solutions
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Four powerful modules that work together seamlessly to transform your HR operations 
            from reactive administration to proactive workforce optimization.
          </p>
        </div>

        {/* Module Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {Object.entries(modules)?.map(([key, module]) => (
            <button
              key={key}
              onClick={() => setActiveModule(key)}
              className={`flex items-center space-x-3 px-6 py-4 rounded-xl transition-brand ${
                activeModule === key
                  ? 'bg-primary text-white shadow-brand'
                  : 'bg-white text-text-secondary hover:bg-muted border border-border'
              }`}
            >
              <Icon name={moduleIcons?.[key]} size={20} />
              <span className="font-medium">{module.title}</span>
            </button>
          ))}
        </div>

        {/* Active Module Content */}
        <div className="bg-white rounded-2xl shadow-brand-lg overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-0">
            {/* Left Content */}
            <div className="p-8 lg:p-12">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Icon name={moduleIcons?.[activeModule]} size={24} className="text-primary" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-text-primary">
                    {modules?.[activeModule]?.title}
                  </h3>
                  <p className="text-text-secondary">{modules?.[activeModule]?.subtitle}</p>
                </div>
              </div>

              <p className="text-text-secondary mb-8 leading-relaxed">
                {modules?.[activeModule]?.description}
              </p>

              {/* Features */}
              <div className="mb-8">
                <h4 className="font-semibold text-text-primary mb-4">Key Features</h4>
                <div className="space-y-3">
                  {modules?.[activeModule]?.features?.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="w-5 h-5 bg-success/10 rounded-full flex items-center justify-center">
                        <Icon name="Check" size={12} className="text-success" />
                      </div>
                      <span className="text-text-secondary">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-muted rounded-lg">
                  <div className="text-2xl font-bold text-primary">
                    {modules?.[activeModule]?.metrics?.timeSaved}
                  </div>
                  <div className="text-sm text-text-secondary">Time Saved</div>
                </div>
                <div className="text-center p-4 bg-muted rounded-lg">
                  <div className="text-2xl font-bold text-success">
                    {modules?.[activeModule]?.metrics?.errorReduction}
                  </div>
                  <div className="text-sm text-text-secondary">Error Reduction</div>
                </div>
                <div className="text-center p-4 bg-muted rounded-lg">
                  <div className="text-2xl font-bold text-accent">
                    {modules?.[activeModule]?.metrics?.satisfaction}
                  </div>
                  <div className="text-sm text-text-secondary">User Rating</div>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative">
              <div className="aspect-square lg:aspect-auto lg:h-full overflow-hidden">
                <Image
                  src={modules?.[activeModule]?.image}
                  alt={modules?.[activeModule]?.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent"></div>
              </div>
              
              {/* Floating ROI Card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-brand">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-text-secondary">Estimated ROI</div>
                    <div className="text-xl font-bold text-success">340%</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-text-secondary">Payback Period</div>
                    <div className="text-xl font-bold text-primary">3.2 months</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoreModulesSection;