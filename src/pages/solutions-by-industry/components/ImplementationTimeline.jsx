import React from 'react';
import Icon from '../../../components/AppIcon';

const ImplementationTimeline = ({ selectedIndustry }) => {
  const timelineData = {
    'tech-startups': {
      title: 'Fast-Track Implementation',
      duration: '4-6 weeks',
      phases: [
        {
          week: 'Week 1',
          title: 'Discovery & Setup',
          description: 'System configuration and data migration planning',
          tasks: ['Initial consultation', 'System setup', 'Data audit', 'Team training schedule'],
          icon: 'Search'
        },
        {
          week: 'Week 2-3',
          title: 'Data Migration & Integration',
          description: 'Migrate existing data and integrate with current tools',
          tasks: ['Employee data migration', 'Payroll integration', 'Slack/Teams setup', 'API connections'],
          icon: 'Database'
        },
        {
          week: 'Week 4-5',
          title: 'Team Training & Testing',
          description: 'Comprehensive training and system testing',
          tasks: ['Admin training', 'Manager workshops', 'Employee onboarding', 'System testing'],
          icon: 'Users'
        },
        {
          week: 'Week 6',
          title: 'Go-Live & Support',
          description: 'Launch with dedicated support and monitoring',
          tasks: ['System launch', '24/7 support', 'Performance monitoring', 'Optimization'],
          icon: 'Rocket'
        }
      ]
    },
    'enterprise': {
      title: 'Enterprise Implementation',
      duration: '12-16 weeks',
      phases: [
        {
          week: 'Week 1-2',
          title: 'Strategic Planning',
          description: 'Comprehensive planning and stakeholder alignment',
          tasks: ['Stakeholder meetings', 'Compliance review', 'Architecture planning', 'Security audit'],
          icon: 'Target'
        },
        {
          week: 'Week 3-6',
          title: 'System Configuration',
          description: 'Custom configuration for enterprise requirements',
          tasks: ['Multi-location setup', 'Role-based permissions', 'Workflow automation', 'Compliance rules'],
          icon: 'Settings'
        },
        {
          week: 'Week 7-10',
          title: 'Data Migration & Integration',
          description: 'Large-scale data migration and system integration',
          tasks: ['Legacy system migration', 'ERP integration', 'SSO configuration', 'API development'],
          icon: 'Database'
        },
        {
          week: 'Week 11-14',
          title: 'Training & Testing',
          description: 'Comprehensive training across all levels',
          tasks: ['Executive briefings', 'Manager certification', 'Employee training', 'UAT testing'],
          icon: 'GraduationCap'
        },
        {
          week: 'Week 15-16',
          title: 'Deployment & Optimization',
          description: 'Phased rollout with continuous optimization',
          tasks: ['Phased deployment', 'Performance tuning', 'Support setup', 'Success metrics'],
          icon: 'TrendingUp'
        }
      ]
    },
    'remote-teams': {
      title: 'Remote-First Implementation',
      duration: '6-8 weeks',
      phases: [
        {
          week: 'Week 1',
          title: 'Remote Assessment',
          description: 'Evaluate current remote work setup and needs',
          tasks: ['Remote work audit', 'Tool inventory', 'Timezone analysis', 'Communication review'],
          icon: 'Globe'
        },
        {
          week: 'Week 2-3',
          title: 'Platform Configuration',
          description: 'Configure for distributed team management',
          tasks: ['Timezone setup', 'Async workflows', 'Virtual team spaces', 'Mobile optimization'],
          icon: 'Smartphone'
        },
        {
          week: 'Week 4-5',
          title: 'Integration & Automation',
          description: 'Connect with remote collaboration tools',
          tasks: ['Video platform integration', 'Project tool sync', 'Time tracking setup', 'Notification rules'],
          icon: 'Zap'
        },
        {
          week: 'Week 6-7',
          title: 'Team Onboarding',
          description: 'Virtual training and adoption support',
          tasks: ['Virtual training sessions', 'Best practices sharing', 'Peer mentoring', 'Feedback collection'],
          icon: 'Users'
        },
        {
          week: 'Week 8',
          title: 'Optimization & Support',
          description: 'Fine-tune for optimal remote performance',
          tasks: ['Performance optimization', 'Workflow refinement', 'Success measurement', 'Ongoing support'],
          icon: 'Activity'
        }
      ]
    },
    'hybrid-organizations': {
      title: 'Hybrid Workplace Implementation',
      duration: '8-10 weeks',
      phases: [
        {
          week: 'Week 1-2',
          title: 'Hybrid Strategy Planning',
          description: 'Define hybrid work policies and requirements',
          tasks: ['Policy development', 'Space assessment', 'Technology audit', 'Employee surveys'],
          icon: 'Home'
        },
        {
          week: 'Week 3-4',
          title: 'System Configuration',
          description: 'Configure for flexible work arrangements',
          tasks: ['Flexible scheduling', 'Space booking system', 'Policy automation', 'Mobile setup'],
          icon: 'Calendar'
        },
        {
          week: 'Week 5-6',
          title: 'Space & Technology Integration',
          description: 'Integrate office management and collaboration tools',
          tasks: ['Desk booking integration', 'Meeting room systems', 'Collaboration tools', 'Security setup'],
          icon: 'Building'
        },
        {
          week: 'Week 7-8',
          title: 'Team Training & Adoption',
          description: 'Train teams on hybrid work best practices',
          tasks: ['Hybrid work training', 'Manager coaching', 'Employee workshops', 'Policy communication'],
          icon: 'Users'
        },
        {
          week: 'Week 9-10',
          title: 'Launch & Optimization',
          description: 'Launch hybrid system with continuous improvement',
          tasks: ['Phased rollout', 'Usage monitoring', 'Feedback integration', 'Continuous optimization'],
          icon: 'TrendingUp'
        }
      ]
    }
  };

  const data = timelineData?.[selectedIndustry];

  if (!data) return null;

  return (
    <section className="py-16 bg-muted">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
            {data?.title}
          </h2>
          <p className="text-lg text-text-secondary mb-2">
            Typical implementation timeline: <span className="font-semibold text-primary">{data?.duration}</span>
          </p>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Our proven implementation methodology ensures smooth deployment with minimal disruption to your operations.
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent hidden lg:block"></div>

          <div className="space-y-8">
            {data?.phases?.map((phase, index) => (
              <div key={index} className="relative flex items-start space-x-8">
                {/* Timeline Dot */}
                <div className="hidden lg:flex w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full items-center justify-center shadow-brand flex-shrink-0 relative z-10">
                  <Icon name={phase?.icon} size={24} color="white" />
                </div>

                {/* Content */}
                <div className="flex-1 bg-white rounded-xl p-6 lg:p-8 shadow-brand hover:shadow-brand-lg transition-shadow">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                    <div className="flex items-center space-x-4 mb-4 lg:mb-0">
                      <div className="lg:hidden w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
                        <Icon name={phase?.icon} size={20} color="white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-text-primary">{phase?.title}</h3>
                        <p className="text-primary font-semibold">{phase?.week}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-text-secondary">
                      <Icon name="Clock" size={16} />
                      <span>Phase {index + 1} of {data?.phases?.length}</span>
                    </div>
                  </div>

                  <p className="text-text-secondary mb-6">{phase?.description}</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {phase?.tasks?.map((task, taskIndex) => (
                      <div key={taskIndex} className="flex items-center space-x-2">
                        <Icon name="CheckCircle" size={16} color="var(--color-success)" />
                        <span className="text-sm text-text-secondary">{task}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12 pt-8 border-t border-border">
          <p className="text-text-secondary mb-6">
            Ready to start your implementation journey?
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition-colors flex items-center space-x-2">
              <Icon name="Calendar" size={18} />
              <span>Schedule Implementation Call</span>
            </button>
            <button className="px-6 py-3 border border-border text-text-primary rounded-lg font-semibold hover:bg-muted transition-colors flex items-center space-x-2">
              <Icon name="Download" size={18} />
              <span>Download Implementation Guide</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImplementationTimeline;