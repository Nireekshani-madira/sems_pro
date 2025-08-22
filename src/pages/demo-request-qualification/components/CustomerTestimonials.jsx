import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const CustomerTestimonials = () => {
  const testimonials = [
    {
      id: 1,
      quote: "The demo was incredibly thorough and showed exactly how SEMS Pro would solve our specific challenges. Within 3 months of implementation, we reduced HR admin time by 60%.",
      author: 'Jennifer Martinez',
      role: 'HR Director',
      company: 'TechFlow Solutions',
      companySize: '150 employees',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face',
      metrics: {
        timeSaved: '60%',
        implementation: '3 months',
        satisfaction: '9.8/10'
      }
    },
    {
      id: 2,
      quote: "The sales team understood our technical requirements perfectly. The integration process was seamless, and we were up and running in just 2 weeks.",
      author: 'David Kim',
      role: 'IT Manager',
      company: 'InnovateCorp',
      companySize: '75 employees',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
      metrics: {
        implementation: '2 weeks',
        integrations: '8 tools',
        uptime: '99.9%'
      }
    },
    {
      id: 3,
      quote: "As a growing startup, we needed something that could scale with us. The demo showed us features we didn't even know we needed. Best investment we've made.",
      author: 'Lisa Thompson',
      role: 'CEO & Founder',
      company: 'GrowthLab',
      companySize: '45 employees',
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop&crop=face',
      metrics: {
        growth: '200%',
        efficiency: '45%',
        roi: '300%'
      }
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow-brand-lg border border-border p-8">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-text-primary mb-2">What Our Customers Say</h3>
        <p className="text-text-secondary">
          Real feedback from companies who started with a demo just like yours
        </p>
      </div>
      <div className="space-y-8">
        {testimonials?.map((testimonial, index) => (
          <div key={testimonial?.id} className="relative">
            <div className="flex flex-col lg:flex-row items-start space-y-4 lg:space-y-0 lg:space-x-6">
              {/* Quote */}
              <div className="flex-1">
                <div className="relative">
                  <Icon 
                    name="Quote" 
                    size={24} 
                    color="var(--color-secondary)" 
                    className="absolute -top-2 -left-2 opacity-50" 
                  />
                  <blockquote className="text-text-primary italic pl-6 pr-4 py-2">
                    "{testimonial?.quote}"
                  </blockquote>
                </div>

                {/* Author Info */}
                <div className="flex items-center space-x-4 mt-4 pl-6">
                  <div className="w-12 h-12 rounded-full overflow-hidden shadow-subtle">
                    <Image
                      src={testimonial?.image}
                      alt={testimonial?.author}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-semibold text-text-primary">{testimonial?.author}</p>
                    <p className="text-sm text-text-secondary">{testimonial?.role}</p>
                    <p className="text-sm text-secondary font-medium">{testimonial?.company}</p>
                    <p className="text-xs text-text-tertiary">{testimonial?.companySize}</p>
                  </div>
                </div>
              </div>

              {/* Metrics */}
              <div className="lg:w-64 bg-gradient-to-br from-muted to-muted/50 rounded-lg p-4">
                <h4 className="text-sm font-semibold text-text-primary mb-3 text-center">Results Achieved</h4>
                <div className="grid grid-cols-3 lg:grid-cols-1 gap-3">
                  {Object.entries(testimonial?.metrics)?.map(([key, value]) => (
                    <div key={key} className="text-center lg:text-left">
                      <div className="text-lg font-bold text-primary">{value}</div>
                      <div className="text-xs text-text-secondary capitalize">
                        {key?.replace(/([A-Z])/g, ' $1')?.trim()}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Separator */}
            {index < testimonials?.length - 1 && (
              <div className="mt-8 border-b border-border"></div>
            )}
          </div>
        ))}
      </div>
      {/* Trust Indicators */}
      <div className="mt-8 pt-6 border-t border-border">
        <div className="flex flex-wrap items-center justify-center gap-8 text-center">
          <div className="flex items-center space-x-2">
            <Icon name="Star" size={20} color="var(--color-accent)" />
            <div>
              <div className="text-lg font-bold text-text-primary">4.9/5</div>
              <div className="text-xs text-text-secondary">Demo Rating</div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Icon name="Users" size={20} color="var(--color-secondary)" />
            <div>
              <div className="text-lg font-bold text-text-primary">500+</div>
              <div className="text-xs text-text-secondary">Demos This Month</div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Icon name="TrendingUp" size={20} color="var(--color-success)" />
            <div>
              <div className="text-lg font-bold text-text-primary">85%</div>
              <div className="text-xs text-text-secondary">Convert to Trial</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerTestimonials;