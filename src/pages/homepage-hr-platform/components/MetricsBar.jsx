import React from 'react';
import Icon from '../../../components/AppIcon';

const MetricsBar = () => {
  const metrics = [
    {
      id: 1,
      value: '87%',
      label: 'Reduction in admin time',
      description: 'Average time saved on manual HR tasks',
      icon: 'Clock',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      borderColor: 'border-primary/20'
    },
    {
      id: 2,
      value: '94%',
      label: 'Employee satisfaction increase',
      description: 'Improved employee experience scores',
      icon: 'Heart',
      color: 'text-success',
      bgColor: 'bg-success/10',
      borderColor: 'border-success/20'
    },
    {
      id: 3,
      value: '50+',
      label: 'Integrations available',
      description: 'Connect with your existing tools',
      icon: 'Plug',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
      borderColor: 'border-secondary/20'
    },
    {
      id: 4,
      value: '500+',
      label: 'Companies trust SEMS Pro',
      description: 'Growing businesses worldwide',
      icon: 'Building2',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      borderColor: 'border-accent/20'
    }
  ];

  return (
    <section className="py-16 bg-white border-y border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-text-primary mb-4">
            Proven Results That Drive Success
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Join hundreds of companies that have transformed their HR operations with SEMS Pro
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics?.map((metric) => (
            <div
              key={metric?.id}
              className={`relative p-6 rounded-xl border ${metric?.borderColor} ${metric?.bgColor} transition-all duration-300 hover:shadow-brand hover:scale-105 group`}
            >
              {/* Icon */}
              <div className={`w-12 h-12 ${metric?.bgColor} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <Icon name={metric?.icon} size={24} className={metric?.color} />
              </div>

              {/* Value */}
              <div className={`text-4xl font-bold ${metric?.color} mb-2`}>
                {metric?.value}
              </div>

              {/* Label */}
              <h3 className="text-lg font-semibold text-text-primary mb-2">
                {metric?.label}
              </h3>

              {/* Description */}
              <p className="text-sm text-text-secondary">
                {metric?.description}
              </p>

              {/* Hover Effect */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/0 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center space-x-2 bg-muted px-6 py-3 rounded-full">
            <Icon name="TrendingUp" size={20} className="text-primary" />
            <span className="text-text-secondary">
              <strong className="text-text-primary">Real metrics</strong> from our customer base
            </span>
            <Icon name="CheckCircle" size={16} className="text-success" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MetricsBar;