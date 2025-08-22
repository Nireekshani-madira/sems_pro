import React from 'react';
import Icon from '../../../components/AppIcon';

const MetricsDashboard = () => {
  const aggregateMetrics = [
    {
      category: "Implementation Success",
      metrics: [
        { label: "Average Implementation Time", value: "6.2 weeks", trend: "down", trendValue: "15%", icon: "Clock" },
        { label: "Customer Success Rate", value: "98.5%", trend: "up", trendValue: "2%", icon: "CheckCircle" },
        { label: "On-Time Delivery", value: "94%", trend: "up", trendValue: "8%", icon: "Target" }
      ]
    },
    {
      category: "Business Impact",
      metrics: [
        { label: "Average Time Savings", value: "68%", trend: "up", trendValue: "12%", icon: "Zap" },
        { label: "Cost Reduction", value: "$127K", trend: "up", trendValue: "18%", icon: "DollarSign" },
        { label: "ROI Achievement Timeline", value: "4.8 months", trend: "down", trendValue: "10%", icon: "TrendingUp" }
      ]
    },
    {
      category: "Employee Experience",
      metrics: [
        { label: "Satisfaction Improvement", value: "+38 pts", trend: "up", trendValue: "5%", icon: "Heart" },
        { label: "Adoption Rate", value: "92%", trend: "up", trendValue: "7%", icon: "Users" },
        { label: "Support Ticket Reduction", value: "73%", trend: "up", trendValue: "15%", icon: "MessageCircle" }
      ]
    }
  ];

  const industryBreakdown = [
    { industry: "Technology", percentage: 42, count: 89, color: "bg-primary" },
    { industry: "Healthcare", percentage: 18, count: 38, color: "bg-secondary" },
    { industry: "Finance", percentage: 15, count: 32, color: "bg-accent" },
    { industry: "Retail", percentage: 12, count: 25, color: "bg-success" },
    { industry: "Manufacturing", percentage: 8, count: 17, color: "bg-warning" },
    { industry: "Other", percentage: 5, count: 11, color: "bg-gray-400" }
  ];

  const companySizeDistribution = [
    { size: "10-50 employees", percentage: 35, count: 74, icon: "Users" },
    { size: "51-200 employees", percentage: 45, count: 95, icon: "Building" },
    { size: "200+ employees", percentage: 20, count: 42, icon: "Building2" }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-muted to-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary rounded-full px-4 py-2 mb-4">
            <Icon name="BarChart3" size={16} />
            <span className="text-sm font-medium">Success Metrics</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            Aggregate Customer Success Data
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Real performance metrics from 200+ successful SEMS Pro implementations
          </p>
        </div>

        {/* Main Metrics Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {aggregateMetrics?.map((category, categoryIndex) => (
            <div key={categoryIndex} className="bg-white rounded-xl shadow-brand p-6">
              <h3 className="font-semibold text-text-primary mb-6 flex items-center">
                <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                {category?.category}
              </h3>
              
              <div className="space-y-6">
                {category?.metrics?.map((metric, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                        <Icon name={metric?.icon} size={16} className="text-text-secondary" />
                      </div>
                      <div>
                        <div className="font-medium text-text-primary">{metric?.label}</div>
                        <div className="text-2xl font-bold text-primary">{metric?.value}</div>
                      </div>
                    </div>
                    
                    <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${
                      metric?.trend === 'up' ?'bg-success/10 text-success' :'bg-warning/10 text-warning'
                    }`}>
                      <Icon 
                        name={metric?.trend === 'up' ? 'TrendingUp' : 'TrendingDown'} 
                        size={12} 
                      />
                      <span>{metric?.trendValue}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Industry & Size Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Industry Breakdown */}
          <div className="bg-white rounded-xl shadow-brand p-6">
            <h3 className="font-semibold text-text-primary mb-6 flex items-center">
              <Icon name="PieChart" size={20} className="mr-3 text-secondary" />
              Success Stories by Industry
            </h3>
            
            <div className="space-y-4">
              {industryBreakdown?.map((item, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-text-primary">{item?.industry}</span>
                      <span className="text-sm text-text-secondary">{item?.count} stories</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className={`${item?.color} h-2 rounded-full transition-all duration-500`}
                        style={{ width: `${item?.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="text-lg font-bold text-text-primary w-12 text-right">
                    {item?.percentage}%
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Company Size Distribution */}
          <div className="bg-white rounded-xl shadow-brand p-6">
            <h3 className="font-semibold text-text-primary mb-6 flex items-center">
              <Icon name="Users" size={20} className="mr-3 text-accent" />
              Success Stories by Company Size
            </h3>
            
            <div className="space-y-6">
              {companySizeDistribution?.map((item, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                    <Icon name={item?.icon} size={20} className="text-accent" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-text-primary">{item?.size}</span>
                      <span className="text-lg font-bold text-accent">{item?.percentage}%</span>
                    </div>
                    <div className="text-sm text-text-secondary">{item?.count} success stories</div>
                    <div className="w-full bg-muted rounded-full h-1.5 mt-2">
                      <div 
                        className="bg-accent h-1.5 rounded-full transition-all duration-500"
                        style={{ width: `${item?.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <div className="bg-primary/5 rounded-xl p-8 border border-primary/20">
            <h3 className="text-xl font-bold text-text-primary mb-2">
              Ready to Join Our Success Stories?
            </h3>
            <p className="text-text-secondary mb-6">
              See how SEMS Pro can transform your HR operations with measurable results
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors flex items-center justify-center space-x-2">
                <Icon name="Calendar" size={16} />
                <span>Schedule Demo</span>
              </button>
              <button className="border border-primary text-primary px-6 py-3 rounded-lg font-medium hover:bg-primary/5 transition-colors flex items-center justify-center space-x-2">
                <Icon name="Download" size={16} />
                <span>Download Report</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MetricsDashboard;