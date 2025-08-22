import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CTASection = () => {
  const ctaOptions = [
    {
      title: 'Interactive Demo',
      description: 'Explore SEMS Pro with guided tours and real data',
      icon: 'Play',
      action: 'Start Demo',
      variant: 'default',
      link: '/demo-request-qualification'
    },
    {
      title: 'Technical Consultation',
      description: 'Discuss integration requirements with our experts',
      icon: 'Users',
      action: 'Book Consultation',
      variant: 'outline',
      link: '/demo-request-qualification'
    },
    {
      title: 'ROI Calculator',
      description: 'Calculate your potential savings and ROI',
      icon: 'Calculator',
      action: 'Calculate ROI',
      variant: 'secondary',
      link: '/demo-request-qualification'
    }
  ];

  const trustSignals = [
    { icon: 'Shield', text: 'SOC 2 Type II Certified' },
    { icon: 'Lock', text: 'GDPR Compliant' },
    { icon: 'Award', text: 'Industry Leader 2024' },
    { icon: 'Users', text: '10,000+ Happy Customers' }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-primary via-primary/95 to-secondary relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-64 h-64 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-accent rounded-full blur-3xl"></div>
      </div>
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Main CTA */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Transform Your HR Operations?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Join thousands of organizations that have revolutionized their workforce management 
            with SEMS Pro's intelligent HR platform.
          </p>

          {/* Primary CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button variant="secondary" size="lg" asChild>
              <Link to="/demo-request-qualification">
                <Icon name="Calendar" size={20} className="mr-2" />
                Schedule Free Demo
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10">
              <Icon name="Download" size={20} className="mr-2" />
              Download Brochure
            </Button>
          </div>

          {/* Trust Signals */}
          <div className="flex flex-wrap justify-center gap-6 text-white/80">
            {trustSignals?.map((signal, index) => (
              <div key={index} className="flex items-center space-x-2">
                <Icon name={signal?.icon} size={16} />
                <span className="text-sm">{signal?.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Options Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {ctaOptions?.map((option, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-white hover:bg-white/15 transition-brand">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                <Icon name={option?.icon} size={32} />
              </div>
              
              <h3 className="text-xl font-bold mb-3 text-center">{option?.title}</h3>
              <p className="text-white/80 mb-6 text-center leading-relaxed">
                {option?.description}
              </p>
              
              <Button 
                variant={option?.variant} 
                fullWidth 
                asChild
                className={option?.variant === 'outline' ? 'border-white/30 text-white hover:bg-white/10' : ''}
              >
                <Link to={option?.link}>
                  {option?.action}
                </Link>
              </Button>
            </div>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          <div>
            <div className="text-3xl font-bold text-accent mb-2">99.9%</div>
            <div className="text-white/80">Uptime SLA</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-accent mb-2">&lt;24h</div>
            <div className="text-white/80">Implementation</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-accent mb-2">24/7</div>
            <div className="text-white/80">Support</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-accent mb-2">340%</div>
            <div className="text-white/80">Average ROI</div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="text-center mt-16 pt-8 border-t border-white/20">
          <p className="text-white/80 mb-4">
            Have questions? Our HR technology experts are here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="flex items-center space-x-2 text-white">
              <Icon name="Phone" size={16} />
              <span>1-800-SEMS-PRO</span>
            </div>
            <div className="flex items-center space-x-2 text-white">
              <Icon name="Mail" size={16} />
              <span>sales@semspro.com</span>
            </div>
            <div className="flex items-center space-x-2 text-white">
              <Icon name="MessageSquare" size={16} />
              <span>Live Chat Available</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;