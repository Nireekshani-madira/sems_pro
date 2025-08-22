import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Link } from 'react-router-dom';

const GetStartedCTA = ({ selectedIndustry }) => {
  const industryData = {
    'tech-startups': {
      title: 'Ready to Scale Your Startup?',
      subtitle: 'Join 500+ tech startups that chose SEMS Pro for their growth journey',
      primaryCTA: 'Start Free Trial',
      secondaryCTA: 'Schedule Startup Demo',
      benefits: [
        'Setup in under 24 hours',
        'Free migration from existing tools',
        'Dedicated startup success manager',
        'Equity management included'
      ],
      urgency: 'Limited time: 50% off first year for qualified startups'
    },
    'enterprise': {
      title: 'Transform Your Enterprise HR',
      subtitle: 'Trusted by Fortune 500 companies for mission-critical HR operations',
      primaryCTA: 'Request Enterprise Demo',
      secondaryCTA: 'Download Security Whitepaper',
      benefits: [
        'White-glove implementation',
        'Dedicated customer success team',
        'Custom integrations included',
        'SOC 2 Type II certified'
      ],
      urgency: 'Book your demo this month and receive complimentary implementation'
    },
    'remote-teams': {
      title: 'Perfect Your Remote Operations',
      subtitle: 'Built for distributed teams that demand excellence',
      primaryCTA: 'Try Remote Features',
      secondaryCTA: 'Watch Remote Demo',
      benefits: [
        'Timezone-aware automation',
        'Virtual team building tools',
        'Async workflow optimization',
        'Global compliance support'
      ],
      urgency: 'Special offer: Free remote team assessment worth $2,500'
    },
    'hybrid-organizations': {
      title: 'Master Hybrid Work',
      subtitle: 'The complete solution for flexible workplace management',
      primaryCTA: 'Explore Hybrid Features',
      secondaryCTA: 'Calculate Space Savings',
      benefits: [
        'Space optimization analytics',
        'Flexible policy automation',
        'Unified employee experience',
        'Location-neutral performance'
      ],
      urgency: 'Early adopter bonus: Free space management consultation'
    }
  };

  const data = industryData?.[selectedIndustry] || industryData?.['tech-startups'];

  return (
    <section className="py-16 bg-gradient-to-br from-primary via-primary/95 to-secondary relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 border border-white/20 rounded-full animate-pulse-subtle"></div>
        <div className="absolute top-32 right-20 w-24 h-24 border border-white/20 rounded-full animate-pulse-subtle" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-20 left-1/4 w-16 h-16 border border-white/20 rounded-full animate-pulse-subtle" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-32 right-1/3 w-20 h-20 border border-white/20 rounded-full animate-pulse-subtle" style={{ animationDelay: '0.5s' }}></div>
      </div>
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            {data?.title}
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            {data?.subtitle}
          </p>

          {/* Urgency Banner */}
          <div className="inline-flex items-center space-x-2 bg-accent/20 border border-accent/30 rounded-full px-6 py-2 mb-8">
            <Icon name="Clock" size={16} color="white" />
            <span className="text-white text-sm font-medium">{data?.urgency}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Benefits */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white mb-6">What's Included:</h3>
            <div className="space-y-4">
              {data?.benefits?.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Icon name="Check" size={16} color="white" />
                  </div>
                  <span className="text-white/90 text-lg">{benefit}</span>
                </div>
              ))}
            </div>

            {/* Trust Indicators */}
            <div className="pt-8 border-t border-white/20">
              <div className="grid grid-cols-2 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-white mb-1">99.9%</div>
                  <div className="text-white/80 text-sm">Uptime SLA</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white mb-1">24/7</div>
                  <div className="text-white/80 text-sm">Expert Support</div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Form */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-white mb-2">Get Started Today</h3>
              <p className="text-white/80">No credit card required • Setup in minutes</p>
            </div>

            <div className="space-y-4">
              <Button variant="secondary" size="lg" fullWidth asChild>
                <Link to="/demo-request-qualification">
                  <Icon name="Rocket" size={20} className="mr-2" />
                  {data?.primaryCTA}
                </Link>
              </Button>

              <Button 
                variant="outline" 
                size="lg" 
                fullWidth 
                className="bg-white/10 border-white/30 text-white hover:bg-white/20"
              >
                <Icon name="Play" size={20} className="mr-2" />
                {data?.secondaryCTA}
              </Button>
            </div>

            {/* Contact Options */}
            <div className="mt-8 pt-6 border-t border-white/20">
              <p className="text-white/80 text-sm text-center mb-4">
                Prefer to talk? We're here to help.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-6 text-sm">
                <a href="tel:+1-555-SEMS-PRO" className="flex items-center space-x-2 text-white/90 hover:text-white transition-colors">
                  <Icon name="Phone" size={16} />
                  <span>+1 (555) SEMS-PRO</span>
                </a>
                <a href="mailto:sales@semspro.com" className="flex items-center space-x-2 text-white/90 hover:text-white transition-colors">
                  <Icon name="Mail" size={16} />
                  <span>sales@semspro.com</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Social Proof */}
        <div className="text-center mt-16 pt-8 border-t border-white/20">
          <p className="text-white/80 mb-6">Trusted by industry leaders</p>
          <div className="flex flex-wrap items-center justify-center space-x-8 opacity-60">
            <div className="text-white font-bold text-lg">TechFlow</div>
            <div className="text-white font-bold text-lg">GlobalTech</div>
            <div className="text-white font-bold text-lg">DistributedWorks</div>
            <div className="text-white font-bold text-lg">FlexiCorp</div>
            <div className="text-white font-bold text-lg">CloudSync</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GetStartedCTA;