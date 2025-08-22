import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Link } from 'react-router-dom';

const IndustryDetails = ({ selectedIndustry }) => {
  const industryData = {
    'tech-startups': {
      title: 'Tech Startups',
      subtitle: 'Scale Fast, Stay Organized',
      description: 'Built for the unique challenges of high-growth technology companies, from seed stage to IPO.',
      features: [
        {
          icon: 'TrendingUp',
          title: 'Rapid Scaling Capabilities',
          description: 'Seamlessly onboard 50+ employees per month with automated workflows and bulk processing.',
          benefits: ['Automated onboarding', 'Bulk user management', 'Scalable org charts']
        },
        {
          icon: 'DollarSign',
          title: 'Equity Management Integration',
          description: 'Track stock options, vesting schedules, and equity compensation across all employees.',
          benefits: ['Vesting tracking', 'Option pool management', 'Cap table integration']
        },
        {
          icon: 'Wifi',
          title: 'Remote-First Coordination',
          description: 'Purpose-built tools for distributed teams with timezone-aware scheduling and async workflows.',
          benefits: ['Global timezone support', 'Async approvals', 'Virtual team building']
        }
      ],
      caseStudy: {
        company: 'TechFlow Solutions',
        industry: 'SaaS Startup',
        employees: '25 → 150',
        timeline: '6 months',
        results: [
          { metric: 'Onboarding Time', before: '2 weeks', after: '2 days', improvement: '85% faster' },
          { metric: 'HR Admin Time', before: '40 hrs/week', after: '12 hrs/week', improvement: '70% reduction' },
          { metric: 'Employee Satisfaction', before: '6.2/10', after: '9.1/10', improvement: '47% increase' }
        ]
      },
      roiCalculator: {
        avgSavings: '$125,000',
        timeReduction: '65%',
        paybackPeriod: '3 months'
      }
    },
    'enterprise': {
      title: 'Enterprise',
      subtitle: 'Compliance-First, Scale-Ready',
      description: 'Enterprise-grade security and compliance features for large organizations with complex hierarchies.',
      features: [
        {
          icon: 'Shield',
          title: 'Compliance Automation',
          description: 'Automated compliance reporting for SOX, GDPR, and industry-specific regulations.',
          benefits: ['Automated audit trails', 'Compliance dashboards', 'Risk management']
        },
        {
          icon: 'BarChart3',
          title: 'Advanced Reporting Hierarchies',
          description: 'Multi-level reporting with custom dashboards for executives, managers, and HR teams.',
          benefits: ['Executive dashboards', 'Custom KPIs', 'Predictive analytics']
        },
        {
          icon: 'MapPin',
          title: 'Multi-Location Management',
          description: 'Centralized management across global offices with local compliance and cultural adaptations.',
          benefits: ['Global policy management', 'Local compliance', 'Cultural customization']
        }
      ],
      caseStudy: {
        company: 'GlobalTech Corp',
        industry: 'Fortune 500',
        employees: '2,500+',
        timeline: '12 months',
        results: [
          { metric: 'Compliance Reporting', before: '120 hrs/month', after: '8 hrs/month', improvement: '93% reduction' },
          { metric: 'Data Accuracy', before: '78%', after: '99.2%', improvement: '27% increase' },
          { metric: 'Audit Preparation', before: '6 weeks', after: '3 days', improvement: '95% faster' }
        ]
      },
      roiCalculator: {
        avgSavings: '$850,000',
        timeReduction: '75%',
        paybackPeriod: '4 months'
      }
    },
    'remote-teams': {
      title: 'Remote Teams',
      subtitle: 'Distance Doesn\'t Matter',
      description: 'Specialized tools for fully distributed teams with emphasis on collaboration and performance visibility.',
      features: [
        {
          icon: 'Clock',
          title: 'Timezone-Aware Scheduling',
          description: 'Smart scheduling that considers global timezones for meetings, deadlines, and approvals.',
          benefits: ['Global calendar sync', 'Smart meeting scheduling', 'Deadline optimization']
        },
        {
          icon: 'Video',
          title: 'Virtual Collaboration Tracking',
          description: 'Track team collaboration without surveillance, focusing on outcomes and engagement.',
          benefits: ['Collaboration metrics', 'Engagement tracking', 'Team health scores']
        },
        {
          icon: 'Target',
          title: 'Outcome-Based Performance',
          description: 'Performance management focused on results rather than hours, perfect for remote work.',
          benefits: ['Goal-based reviews', 'Outcome tracking', 'Flexible performance cycles']
        }
      ],
      caseStudy: {
        company: 'DistributedWorks',
        industry: 'Digital Agency',
        employees: '85 remote',
        timeline: '4 months',
        results: [
          { metric: 'Team Coordination', before: '3.2/10', after: '8.7/10', improvement: '172% increase' },
          { metric: 'Project Delivery', before: '67% on-time', after: '94% on-time', improvement: '40% improvement' },
          { metric: 'Employee Engagement', before: '5.8/10', after: '8.9/10', improvement: '53% increase' }
        ]
      },
      roiCalculator: {
        avgSavings: '$95,000',
        timeReduction: '55%',
        paybackPeriod: '2 months'
      }
    },
    'hybrid-organizations': {
      title: 'Hybrid Organizations',
      subtitle: 'Best of Both Worlds',
      description: 'Flexible solutions for organizations balancing in-office and remote work with dynamic policies.',
      features: [
        {
          icon: 'Calendar',
          title: 'Flexible Work Policies',
          description: 'Dynamic policy management that adapts to changing work arrangements and employee preferences.',
          benefits: ['Policy automation', 'Flexible scheduling', 'Preference tracking']
        },
        {
          icon: 'Home',
          title: 'Space Management Integration',
          description: 'Integrated desk booking and space utilization tracking for optimal office resource management.',
          benefits: ['Desk booking system', 'Space analytics', 'Resource optimization']
        },
        {
          icon: 'Activity',
          title: 'Hybrid Performance Measurement',
          description: 'Fair performance evaluation across different work environments with location-agnostic metrics.',
          benefits: ['Location-neutral metrics', 'Hybrid team analytics', 'Fair evaluation systems']
        }
      ],
      caseStudy: {
        company: 'FlexiCorp Industries',
        industry: 'Manufacturing',
        employees: '450 hybrid',
        timeline: '8 months',
        results: [
          { metric: 'Space Utilization', before: '45%', after: '87%', improvement: '93% increase' },
          { metric: 'Work-Life Balance', before: '6.1/10', after: '8.6/10', improvement: '41% increase' },
          { metric: 'Operational Efficiency', before: '72%', after: '91%', improvement: '26% increase' }
        ]
      },
      roiCalculator: {
        avgSavings: '$180,000',
        timeReduction: '60%',
        paybackPeriod: '3 months'
      }
    }
  };

  const data = industryData?.[selectedIndustry];

  if (!data) return null;

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-text-primary mb-4">
            {data?.title}
          </h2>
          <p className="text-xl text-accent font-semibold mb-4">{data?.subtitle}</p>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            {data?.description}
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {data?.features?.map((feature, index) => (
            <div key={index} className="bg-card rounded-xl p-8 shadow-brand hover:shadow-brand-lg transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center mb-6">
                <Icon name={feature?.icon} size={28} color="white" />
              </div>
              <h3 className="text-xl font-bold text-text-primary mb-4">{feature?.title}</h3>
              <p className="text-text-secondary mb-6">{feature?.description}</p>
              <ul className="space-y-2">
                {feature?.benefits?.map((benefit, idx) => (
                  <li key={idx} className="flex items-center space-x-2">
                    <Icon name="Check" size={16} color="var(--color-success)" />
                    <span className="text-sm text-text-secondary">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Case Study */}
        <div className="bg-gradient-to-r from-muted to-surface rounded-2xl p-8 lg:p-12 mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Icon name="Award" size={20} color="var(--color-accent)" />
                <span className="text-accent font-semibold text-sm uppercase tracking-wide">Success Story</span>
              </div>
              <h3 className="text-2xl font-bold text-text-primary mb-2">{data?.caseStudy?.company}</h3>
              <p className="text-text-secondary mb-4">{data?.caseStudy?.industry} • {data?.caseStudy?.employees} employees</p>
              <p className="text-text-secondary mb-6">Implementation completed in {data?.caseStudy?.timeline}</p>
              <Button variant="outline" asChild>
                <Link to="/customer-success-stories">
                  <Icon name="ExternalLink" size={16} className="mr-2" />
                  Read Full Case Study
                </Link>
              </Button>
            </div>
            <div className="space-y-4">
              {data?.caseStudy?.results?.map((result, index) => (
                <div key={index} className="bg-white rounded-lg p-4 shadow-subtle">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-text-primary">{result?.metric}</span>
                    <span className="text-success font-bold">{result?.improvement}</span>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-text-secondary">
                    <span>Before: {result?.before}</span>
                    <Icon name="ArrowRight" size={14} />
                    <span>After: {result?.after}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ROI Calculator */}
        <div className="bg-gradient-to-br from-primary to-secondary rounded-2xl p-8 lg:p-12 text-white">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold mb-4">ROI Calculator</h3>
            <p className="text-white/90 max-w-2xl mx-auto">
              See the potential return on investment for your {data?.title?.toLowerCase()} organization
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">{data?.roiCalculator?.avgSavings}</div>
              <div className="text-white/80">Average Annual Savings</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">{data?.roiCalculator?.timeReduction}</div>
              <div className="text-white/80">Time Reduction</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">{data?.roiCalculator?.paybackPeriod}</div>
              <div className="text-white/80">Payback Period</div>
            </div>
          </div>
          <div className="text-center">
            <Button variant="secondary" size="lg">
              <Icon name="Calculator" size={20} className="mr-2" />
              Calculate Your ROI
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustryDetails;