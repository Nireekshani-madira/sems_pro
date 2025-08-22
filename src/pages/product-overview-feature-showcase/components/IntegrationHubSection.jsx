import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const IntegrationHubSection = () => {
  const [activeCategory, setActiveCategory] = useState('productivity');
  const [selectedIntegration, setSelectedIntegration] = useState(null);

  const integrationCategories = {
    productivity: {
      title: 'Productivity & Communication',
      icon: 'MessageSquare',
      count: 15,
      integrations: [
        {
          name: 'Slack',
          logo: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=100&h=100&fit=crop',
          description: 'Real-time HR notifications and employee engagement',
          complexity: 'Simple',
          timeline: '1-2 hours',
          features: ['Automated notifications', 'Employee directory sync', 'Leave request approvals'],
          status: 'Popular'
        },
        {
          name: 'Microsoft Teams',
          logo: 'https://images.unsplash.com/photo-1633419461186-7d40a38105ec?w=100&h=100&fit=crop',
          description: 'Seamless collaboration and HR workflow integration',
          complexity: 'Simple',
          timeline: '2-3 hours',
          features: ['Calendar integration', 'Meeting scheduling', 'Team announcements'],
          status: 'New'
        },
        {
          name: 'Google Workspace',
          logo: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=100&h=100&fit=crop',
          description: 'Complete productivity suite integration',
          complexity: 'Moderate',
          timeline: '4-6 hours',
          features: ['SSO integration', 'Calendar sync', 'Document management'],
          status: 'Popular'
        },
        {
          name: 'Zoom',
          logo: 'https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?w=100&h=100&fit=crop',
          description: 'Video conferencing and virtual meeting integration',
          complexity: 'Simple',
          timeline: '1-2 hours',
          features: ['Meeting scheduling', 'Interview coordination', 'Training sessions'],
          status: 'Featured'
        }
      ]
    },
    finance: {
      title: 'Finance & Payroll',
      icon: 'DollarSign',
      count: 12,
      integrations: [
        {
          name: 'QuickBooks',
          logo: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=100&h=100&fit=crop',
          description: 'Automated payroll and expense management',
          complexity: 'Moderate',
          timeline: '6-8 hours',
          features: ['Payroll automation', 'Expense tracking', 'Tax compliance'],
          status: 'Popular'
        },
        {
          name: 'ADP',
          logo: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=100&h=100&fit=crop',
          description: 'Enterprise payroll and benefits administration',
          complexity: 'Complex',
          timeline: '2-3 days',
          features: ['Benefits management', 'Tax processing', 'Compliance reporting'],
          status: 'Enterprise'
        },
        {
          name: 'Xero',
          logo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=100&h=100&fit=crop',
          description: 'Cloud-based accounting and financial management',
          complexity: 'Moderate',
          timeline: '4-6 hours',
          features: ['Financial reporting', 'Expense management', 'Invoice processing'],
          status: 'New'
        }
      ]
    },
    crm: {
      title: 'CRM & Sales',
      icon: 'Users',
      count: 8,
      integrations: [
        {
          name: 'Salesforce',
          logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop',
          description: 'Customer relationship and sales team management',
          complexity: 'Complex',
          timeline: '1-2 days',
          features: ['Lead management', 'Sales team tracking', 'Performance analytics'],
          status: 'Enterprise'
        },
        {
          name: 'HubSpot',
          logo: 'https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=100&h=100&fit=crop',
          description: 'Inbound marketing and sales automation',
          complexity: 'Moderate',
          timeline: '4-6 hours',
          features: ['Contact management', 'Marketing automation', 'Sales pipeline'],
          status: 'Popular'
        }
      ]
    },
    development: {
      title: 'Development & IT',
      icon: 'Code',
      count: 18,
      integrations: [
        {
          name: 'GitHub',
          logo: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=100&h=100&fit=crop',
          description: 'Developer productivity and project management',
          complexity: 'Simple',
          timeline: '2-3 hours',
          features: ['Code review tracking', 'Project assignments', 'Developer metrics'],
          status: 'Popular'
        },
        {
          name: 'Jira',
          logo: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=100&h=100&fit=crop',
          description: 'Agile project management and issue tracking',
          complexity: 'Moderate',
          timeline: '4-6 hours',
          features: ['Sprint planning', 'Issue tracking', 'Team workload'],
          status: 'Featured'
        },
        {
          name: 'Azure DevOps',
          logo: 'https://images.unsplash.com/photo-1633419461186-7d40a38105ec?w=100&h=100&fit=crop',
          description: 'Complete DevOps lifecycle management',
          complexity: 'Complex',
          timeline: '1-2 days',
          features: ['Pipeline management', 'Release tracking', 'Team collaboration'],
          status: 'Enterprise'
        }
      ]
    }
  };

  const complexityColors = {
    'Simple': 'text-success bg-success/10',
    'Moderate': 'text-warning bg-warning/10',
    'Complex': 'text-error bg-error/10'
  };

  const statusColors = {
    'Popular': 'text-primary bg-primary/10',
    'New': 'text-accent bg-accent/10',
    'Featured': 'text-secondary bg-secondary/10',
    'Enterprise': 'text-text-primary bg-muted'
  };

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-secondary/10 text-secondary rounded-full px-4 py-2 mb-4">
            <Icon name="Puzzle" size={16} />
            <span className="text-sm font-medium">Integration Hub</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
            50+ Seamless Integrations
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Connect SEMS Pro with your existing business tools and create a unified ecosystem 
            that eliminates data silos and streamlines workflows across your organization.
          </p>
        </div>

        {/* Category Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {Object.entries(integrationCategories)?.map(([key, category]) => (
            <button
              key={key}
              onClick={() => setActiveCategory(key)}
              className={`flex items-center space-x-3 px-6 py-4 rounded-xl transition-brand ${
                activeCategory === key
                  ? 'bg-secondary text-white shadow-brand'
                  : 'bg-white text-text-secondary hover:bg-muted border border-border'
              }`}
            >
              <Icon name={category?.icon} size={20} />
              <span className="font-medium">{category?.title}</span>
              <span className={`text-xs px-2 py-1 rounded-full ${
                activeCategory === key ? 'bg-white/20' : 'bg-muted'
              }`}>
                {category?.count}
              </span>
            </button>
          ))}
        </div>

        {/* Integration Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {integrationCategories?.[activeCategory]?.integrations?.map((integration, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-brand border border-border hover:shadow-brand-lg transition-brand cursor-pointer"
              onClick={() => setSelectedIntegration(integration)}
            >
              <div className="p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-lg overflow-hidden">
                      <Image
                        src={integration?.logo}
                        alt={integration?.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="font-semibold text-text-primary">{integration?.name}</h3>
                      <div className="flex items-center space-x-2">
                        <span className={`text-xs px-2 py-1 rounded-full ${complexityColors?.[integration?.complexity]}`}>
                          {integration?.complexity}
                        </span>
                        <span className={`text-xs px-2 py-1 rounded-full ${statusColors?.[integration?.status]}`}>
                          {integration?.status}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-text-secondary mb-4 line-clamp-2">
                  {integration?.description}
                </p>

                {/* Timeline */}
                <div className="flex items-center space-x-2 mb-4">
                  <Icon name="Clock" size={14} className="text-text-tertiary" />
                  <span className="text-sm text-text-secondary">Setup: {integration?.timeline}</span>
                </div>

                {/* Features Preview */}
                <div className="space-y-2">
                  {integration?.features?.slice(0, 2)?.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-secondary rounded-full"></div>
                      <span className="text-xs text-text-secondary">{feature}</span>
                    </div>
                  ))}
                  {integration?.features?.length > 2 && (
                    <div className="text-xs text-text-tertiary">
                      +{integration?.features?.length - 2} more features
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Integration Stats */}
        <div className="bg-white rounded-2xl shadow-brand-lg p-8 lg:p-12">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-secondary mb-2">50+</div>
              <div className="text-text-secondary">Total Integrations</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-success mb-2">99.9%</div>
              <div className="text-text-secondary">Uptime SLA</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">&lt;24h</div>
              <div className="text-text-secondary">Average Setup</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent mb-2">24/7</div>
              <div className="text-text-secondary">Support Available</div>
            </div>
          </div>
        </div>

        {/* API Documentation CTA */}
        <div className="text-center mt-12">
          <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 lg:p-12 text-white">
            <h3 className="text-2xl font-bold mb-4">Need a Custom Integration?</h3>
            <p className="text-white/90 mb-8 max-w-2xl mx-auto">
              Our comprehensive API and webhook system makes it easy to build custom integrations 
              with any business tool in your tech stack.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-3 bg-white text-primary rounded-lg font-medium hover:bg-white/90 transition-brand flex items-center justify-center space-x-2">
                <Icon name="Code" size={20} />
                <span>API Documentation</span>
              </button>
              <button className="px-8 py-3 border border-white/30 text-white rounded-lg font-medium hover:bg-white/10 transition-brand flex items-center justify-center space-x-2">
                <Icon name="MessageSquare" size={20} />
                <span>Contact Integration Team</span>
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* Integration Detail Modal */}
      {selectedIntegration && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-lg overflow-hidden">
                    <Image
                      src={selectedIntegration?.logo}
                      alt={selectedIntegration?.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-text-primary">{selectedIntegration?.name}</h3>
                    <p className="text-text-secondary">Integration Details</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedIntegration(null)}
                  className="p-2 hover:bg-muted rounded-lg transition-brand"
                >
                  <Icon name="X" size={20} />
                </button>
              </div>
            </div>
            
            <div className="p-6">
              <p className="text-text-secondary mb-6">{selectedIntegration?.description}</p>
              
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h4 className="font-semibold text-text-primary mb-3">Setup Information</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Complexity:</span>
                      <span className={`px-2 py-1 rounded text-xs ${complexityColors?.[selectedIntegration?.complexity]}`}>
                        {selectedIntegration?.complexity}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Timeline:</span>
                      <span className="text-text-primary">{selectedIntegration?.timeline}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Status:</span>
                      <span className={`px-2 py-1 rounded text-xs ${statusColors?.[selectedIntegration?.status]}`}>
                        {selectedIntegration?.status}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold text-text-primary mb-3">Key Features</h4>
                  <div className="space-y-2">
                    {selectedIntegration?.features?.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <Icon name="Check" size={14} className="text-success" />
                        <span className="text-sm text-text-secondary">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="flex gap-4">
                <button className="flex-1 px-6 py-3 bg-secondary text-white rounded-lg font-medium hover:bg-secondary/90 transition-brand">
                  Start Integration
                </button>
                <button className="px-6 py-3 border border-border text-text-primary rounded-lg font-medium hover:bg-muted transition-brand">
                  View Documentation
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default IntegrationHubSection;