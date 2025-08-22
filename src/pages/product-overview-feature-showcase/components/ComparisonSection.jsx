import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const ComparisonSection = () => {
  const [activeComparison, setActiveComparison] = useState('traditional');

  const comparisons = {
    traditional: {
      title: 'SEMS Pro vs Traditional HRMS',
      subtitle: 'See how we stack up against legacy HR systems',
      categories: [
        {
          name: 'Implementation Time',
          semsProValue: '2-4 weeks',
          competitorValue: '6-12 months',
          semsProAdvantage: true
        },
        {
          name: 'User Training Required',
          semsProValue: '2-4 hours',
          competitorValue: '40-80 hours',
          semsProAdvantage: true
        },
        {
          name: 'Mobile Experience',
          semsProValue: 'Native apps with full functionality',
          competitorValue: 'Limited mobile web interface',
          semsProAdvantage: true
        },
        {
          name: 'AI-Powered Features',
          semsProValue: 'Built-in predictive analytics',
          competitorValue: 'Add-on modules (extra cost)',
          semsProAdvantage: true
        },
        {
          name: 'Integration Complexity',
          semsProValue: 'API-first, 50+ pre-built',
          competitorValue: 'Custom development required',
          semsProAdvantage: true
        },
        {
          name: 'Total Cost of Ownership',
          semsProValue: '60% lower over 3 years',
          competitorValue: 'Higher due to customization',
          semsProAdvantage: true
        }
      ]
    },
    competitors: {
      title: 'SEMS Pro vs Leading Competitors',
      subtitle: 'Feature-by-feature comparison with top HR platforms',
      categories: [
        {
          name: 'Predictive Analytics',
          semsProValue: 'Advanced ML models included',
          competitorValue: 'Basic reporting only',
          semsProAdvantage: true
        },
        {
          name: 'Workflow Automation',
          semsProValue: 'Visual workflow builder',
          competitorValue: 'Pre-defined workflows only',
          semsProAdvantage: true
        },
        {
          name: 'Employee Experience',
          semsProValue: '4.8/5 user satisfaction',
          competitorValue: '3.2/5 average rating',
          semsProAdvantage: true
        },
        {
          name: 'Security & Compliance',
          semsProValue: 'SOC 2 Type II, GDPR ready',
          competitorValue: 'Basic compliance features',
          semsProAdvantage: true
        },
        {
          name: 'Support Response Time',
          semsProValue: '< 2 hours average',
          competitorValue: '24-48 hours typical',
          semsProAdvantage: true
        },
        {
          name: 'Customization Flexibility',
          semsProValue: 'No-code customization',
          competitorValue: 'Requires technical expertise',
          semsProAdvantage: true
        }
      ]
    }
  };

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-accent/10 text-accent rounded-full px-4 py-2 mb-4">
            <Icon name="BarChart3" size={16} />
            <span className="text-sm font-medium">Feature Comparison</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
            Why SEMS Pro Leads the Market
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            See how SEMS Pro's innovative approach to HR management delivers superior results 
            compared to traditional systems and leading competitors.
          </p>
        </div>

        {/* Comparison Toggle */}
        <div className="flex justify-center mb-12">
          <div className="bg-muted rounded-lg p-1">
            <button
              onClick={() => setActiveComparison('traditional')}
              className={`px-6 py-3 rounded-lg font-medium transition-brand ${
                activeComparison === 'traditional' ?'bg-white text-primary shadow-brand' :'text-text-secondary hover:text-primary'
              }`}
            >
              vs Traditional HRMS
            </button>
            <button
              onClick={() => setActiveComparison('competitors')}
              className={`px-6 py-3 rounded-lg font-medium transition-brand ${
                activeComparison === 'competitors' ?'bg-white text-primary shadow-brand' :'text-text-secondary hover:text-primary'
              }`}
            >
              vs Leading Competitors
            </button>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="bg-white rounded-2xl shadow-brand-lg overflow-hidden">
          <div className="p-8 border-b border-border">
            <h3 className="text-2xl font-bold text-text-primary mb-2">
              {comparisons?.[activeComparison]?.title}
            </h3>
            <p className="text-text-secondary">
              {comparisons?.[activeComparison]?.subtitle}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-6 font-semibold text-text-primary">Feature</th>
                  <th className="text-center p-6 font-semibold text-primary">
                    <div className="flex items-center justify-center space-x-2">
                      <Icon name="Crown" size={20} />
                      <span>SEMS Pro</span>
                    </div>
                  </th>
                  <th className="text-center p-6 font-semibold text-text-secondary">
                    {activeComparison === 'traditional' ? 'Traditional HRMS' : 'Competitors'}
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisons?.[activeComparison]?.categories?.map((category, index) => (
                  <tr key={index} className="border-b border-border hover:bg-muted/30 transition-brand">
                    <td className="p-6 font-medium text-text-primary">
                      {category?.name}
                    </td>
                    <td className="p-6 text-center">
                      <div className="flex items-center justify-center space-x-2">
                        <Icon name="Check" size={16} className="text-success" />
                        <span className="text-text-primary font-medium">
                          {category?.semsProValue}
                        </span>
                      </div>
                    </td>
                    <td className="p-6 text-center">
                      <div className="flex items-center justify-center space-x-2">
                        <Icon name="X" size={16} className="text-error" />
                        <span className="text-text-secondary">
                          {category?.competitorValue}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ROI Calculator Preview */}
        <div className="mt-16 bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 lg:p-12 text-white">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-4">Calculate Your ROI</h3>
              <p className="text-white/90 mb-6">
                See exactly how much time and money SEMS Pro can save your organization 
                with our interactive ROI calculator.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Icon name="Calculator" size={20} />
                  <span>Personalized cost-benefit analysis</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Icon name="TrendingUp" size={20} />
                  <span>Implementation timeline projections</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Icon name="DollarSign" size={20} />
                  <span>3-year total savings estimate</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h4 className="font-semibold mb-4">Quick ROI Preview</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent">$127K</div>
                  <div className="text-sm text-white/80">Annual Savings</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent">340%</div>
                  <div className="text-sm text-white/80">3-Year ROI</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent">3.2</div>
                  <div className="text-sm text-white/80">Months Payback</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent">85%</div>
                  <div className="text-sm text-white/80">Time Saved</div>
                </div>
              </div>
              <button className="w-full mt-6 px-6 py-3 bg-white text-primary rounded-lg font-medium hover:bg-white/90 transition-brand">
                Get Detailed ROI Report
              </button>
            </div>
          </div>
        </div>

        {/* Implementation Timeline */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-text-primary text-center mb-12">
            Implementation Timeline Comparison
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* SEMS Pro Timeline */}
            <div className="bg-white rounded-xl shadow-brand p-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon name="Crown" size={16} className="text-primary" />
                </div>
                <h4 className="font-semibold text-primary">SEMS Pro Implementation</h4>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-success rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">1</span>
                  </div>
                  <div>
                    <div className="font-medium text-text-primary">Week 1-2: Setup & Configuration</div>
                    <div className="text-sm text-text-secondary">Initial setup and data migration</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-success rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">2</span>
                  </div>
                  <div>
                    <div className="font-medium text-text-primary">Week 3: Training & Testing</div>
                    <div className="text-sm text-text-secondary">User training and system testing</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-success rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">3</span>
                  </div>
                  <div>
                    <div className="font-medium text-text-primary">Week 4: Go Live</div>
                    <div className="text-sm text-text-secondary">Full deployment and support</div>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-success/10 rounded-lg">
                <div className="text-center">
                  <div className="text-2xl font-bold text-success">4 weeks</div>
                  <div className="text-sm text-text-secondary">Total implementation time</div>
                </div>
              </div>
            </div>

            {/* Traditional HRMS Timeline */}
            <div className="bg-white rounded-xl shadow-brand p-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-8 h-8 bg-error/10 rounded-lg flex items-center justify-center">
                  <Icon name="Clock" size={16} className="text-error" />
                </div>
                <h4 className="font-semibold text-error">Traditional HRMS Implementation</h4>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-error rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">1</span>
                  </div>
                  <div>
                    <div className="font-medium text-text-primary">Months 1-3: Planning & Design</div>
                    <div className="text-sm text-text-secondary">Requirements gathering and system design</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-error rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">2</span>
                  </div>
                  <div>
                    <div className="font-medium text-text-primary">Months 4-8: Development</div>
                    <div className="text-sm text-text-secondary">Custom development and integrations</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-error rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">3</span>
                  </div>
                  <div>
                    <div className="font-medium text-text-primary">Months 9-12: Testing & Training</div>
                    <div className="text-sm text-text-secondary">Extensive testing and user training</div>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-error/10 rounded-lg">
                <div className="text-center">
                  <div className="text-2xl font-bold text-error">12 months</div>
                  <div className="text-sm text-text-secondary">Typical implementation time</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComparisonSection;