import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AlternativeOptions = () => {
  const alternatives = [
    {
      id: 1,
      icon: 'Play',
      title: 'Self-Guided Product Tour',
      description: 'Explore SEMS Pro at your own pace with our interactive product walkthrough',
      duration: '15 minutes',
      features: ['Interactive demos', 'Feature highlights', 'Use case scenarios'],
      cta: 'Start Tour',
      link: '/product-overview-feature-showcase',
      color: 'secondary'
    },
    {
      id: 2,
      icon: 'Download',
      title: 'Resource Library',
      description: 'Download comprehensive guides, case studies, and implementation resources',
      duration: 'Instant access',
      features: ['Implementation guides', 'ROI calculators', 'Best practices'],
      cta: 'Browse Resources',
      link: '/resource-center-knowledge-hub',
      color: 'accent'
    },
    {
      id: 3,
      icon: 'Zap',
      title: 'Free Trial Account',
      description: 'Get hands-on experience with a fully functional SEMS Pro trial environment',
      duration: '14-day trial',
      features: ['Full feature access', 'Sample data included', 'Email support'],
      cta: 'Start Free Trial',
      link: '#',
      color: 'success'
    }
  ];

  const handleTrialClick = (e) => {
    e?.preventDefault();
    // Mock trial signup process
    alert('Trial signup would be handled here. For demo purposes, this redirects to the homepage.');
    window.location.href = '/homepage-hr-platform';
  };

  return (
    <div className="bg-gradient-to-br from-muted to-muted/50 rounded-xl p-8 border border-border">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-text-primary mb-2">Not Ready for a Demo?</h3>
        <p className="text-text-secondary">
          No problem! Here are other ways to explore SEMS Pro and learn about our HR solutions
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {alternatives?.map((option) => (
          <div key={option?.id} className="bg-white rounded-lg shadow-subtle border border-border p-6 hover:shadow-brand transition-all duration-300">
            <div className="text-center mb-6">
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 ${
                option?.color === 'secondary' ? 'bg-secondary/10' :
                option?.color === 'accent'? 'bg-accent/10' : 'bg-success/10'
              }`}>
                <Icon 
                  name={option?.icon} 
                  size={24} 
                  color={
                    option?.color === 'secondary' ? 'var(--color-secondary)' :
                    option?.color === 'accent' ? 'var(--color-accent)' :
                    'var(--color-success)'
                  }
                />
              </div>
              <h4 className="text-lg font-bold text-text-primary mb-2">{option?.title}</h4>
              <p className="text-sm text-text-secondary mb-4">{option?.description}</p>
              
              <div className="flex items-center justify-center space-x-2 mb-4">
                <Icon name="Clock" size={16} color="var(--color-text-tertiary)" />
                <span className="text-sm text-text-tertiary">{option?.duration}</span>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              {option?.features?.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <Icon name="Check" size={16} color="var(--color-success)" />
                  <span className="text-sm text-text-secondary">{feature}</span>
                </div>
              ))}
            </div>

            {option?.id === 3 ? (
              <Button
                variant={option?.color === 'secondary' ? 'outline' : 'default'}
                fullWidth
                onClick={handleTrialClick}
                iconName={option?.icon}
                iconPosition="left"
              >
                {option?.cta}
              </Button>
            ) : (
              <Button
                variant={option?.color === 'secondary' ? 'outline' : 'default'}
                fullWidth
                asChild
                iconName={option?.icon}
                iconPosition="left"
              >
                <Link to={option?.link}>
                  {option?.cta}
                </Link>
              </Button>
            )}
          </div>
        ))}
      </div>
      <div className="mt-8 p-6 bg-white/50 rounded-lg border border-white/20">
        <div className="text-center">
          <h4 className="font-semibold text-text-primary mb-2">Questions? We're Here to Help</h4>
          <p className="text-sm text-text-secondary mb-4">
            Our team is available to answer any questions about SEMS Pro, even if you're not ready for a demo
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="flex items-center space-x-2">
              <Icon name="Mail" size={16} color="var(--color-secondary)" />
              <span className="text-sm text-text-secondary">hello@semspro.com</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Phone" size={16} color="var(--color-secondary)" />
              <span className="text-sm text-text-secondary">1-800-SEMS-PRO</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="MessageCircle" size={16} color="var(--color-secondary)" />
              <span className="text-sm text-text-secondary">Live Chat Available</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlternativeOptions;