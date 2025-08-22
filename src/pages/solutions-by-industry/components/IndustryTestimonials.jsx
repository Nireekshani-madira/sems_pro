import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const IndustryTestimonials = ({ selectedIndustry }) => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonialData = {
    'tech-startups': [
      {
        quote: `SEMS Pro transformed our chaotic hiring process into a streamlined machine. We went from 2-week onboarding to same-day productivity. The equity tracking alone saved us countless hours during our Series A.`,
        author: 'Sarah Chen',
        title: 'Head of People Operations',
        company: 'CloudSync Technologies',
        industry: 'SaaS Startup',
        employees: '85',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
        metrics: [
          { label: 'Onboarding Time', value: '85% faster' },
          { label: 'HR Efficiency', value: '70% improvement' },
          { label: 'Employee Satisfaction', value: '9.2/10' }
        ]
      },
      {
        quote: `As a remote-first startup, we needed something that understood our culture. SEMS Pro's timezone-aware features and async workflows are game-changers. Our distributed team feels more connected than ever.`,author: 'Marcus Rodriguez',title: 'Co-founder & CTO',company: 'DevFlow Solutions',industry: 'Development Tools',employees: '42',avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
        metrics: [
          { label: 'Team Coordination', value: '90% improvement' },
          { label: 'Remote Engagement', value: '8.7/10' },
          { label: 'Process Efficiency', value: '65% faster' }
        ]
      }
    ],
    'enterprise': [
      {
        quote: `Implementing SEMS Pro across our 2,500+ employee organization was seamless. The compliance automation and multi-location management capabilities exceeded our expectations. Our audit preparation time dropped from weeks to days.`,
        author: 'Jennifer Walsh',title: 'VP of Human Resources',company: 'GlobalTech Industries',industry: 'Manufacturing',employees: '2,800',avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face',
        metrics: [
          { label: 'Audit Preparation', value: '95% faster' },
          { label: 'Compliance Accuracy', value: '99.8%' },
          { label: 'Cost Savings', value: '$850K annually' }
        ]
      },
      {
        quote: `The executive dashboards and predictive analytics have transformed how we make workforce decisions. We can now identify retention risks months in advance and take proactive action. It's like having a crystal ball for HR.`,
        author: 'David Kim',
        title: 'Chief People Officer',
        company: 'Meridian Financial',
        industry: 'Financial Services',
        employees: '1,200',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
        metrics: [
          { label: 'Retention Prediction', value: '87% accuracy' },
          { label: 'Decision Speed', value: '60% faster' },
          { label: 'Strategic Insights', value: '10x improvement' }
        ]
      }
    ],
    'remote-teams': [
      {
        quote: `Managing a fully distributed team across 12 countries was a nightmare before SEMS Pro. Now, timezone coordination is automatic, performance tracking is outcome-based, and our team culture is stronger than ever.`,
        author: 'Elena Vasquez',
        title: 'Director of Operations',
        company: 'DistributedWorks',
        industry: 'Digital Marketing',
        employees: '95',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
        metrics: [
          { label: 'Global Coordination', value: '85% improvement' },
          { label: 'Team Satisfaction', value: '9.1/10' },
          { label: 'Productivity', value: '40% increase' }
        ]
      },
      {
        quote: `The virtual collaboration tracking without surveillance approach was exactly what we needed. Our team feels trusted and empowered, while we get the insights we need to support them better.`,
        author: 'Alex Thompson',
        title: 'People & Culture Lead',
        company: 'RemoteFirst Agency',
        industry: 'Creative Services',
        employees: '67',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
        metrics: [
          { label: 'Trust Score', value: '9.4/10' },
          { label: 'Collaboration', value: '75% improvement' },
          { label: 'Work-Life Balance', value: '8.8/10' }
        ]
      }
    ],
    'hybrid-organizations': [
      {
        quote: `SEMS Pro's hybrid workplace features are phenomenal. Space utilization optimization saved us $180K in office costs, and our employees love the flexibility. The location-neutral performance metrics ensure fairness across all work arrangements.`,
        author: 'Rachel Martinez',title: 'Head of Workplace Experience',company: 'FlexiCorp Industries',industry: 'Technology Consulting',employees: '450',avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face',
        metrics: [
          { label: 'Space Optimization', value: '$180K saved' },
          { label: 'Employee Flexibility', value: '92% satisfaction' },
          { label: 'Fairness Score', value: '9.3/10' }
        ]
      },
      {
        quote: `The seamless integration between office and remote work is incredible. Our desk booking system, policy automation, and hybrid performance measurement create a truly unified experience regardless of where people work.`,
        author: 'Michael Chang',title: 'VP of People Operations',company: 'HybridTech Solutions',industry: 'Software Development',employees: '320',avatar: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=150&h=150&fit=crop&crop=face',
        metrics: [
          { label: 'Unified Experience', value: '88% rating' },
          { label: 'Policy Compliance', value: '96% adherence' },
          { label: 'Hybrid Efficiency', value: '55% improvement' }
        ]
      }
    ]
  };

  const testimonials = testimonialData?.[selectedIndustry] || [];

  if (testimonials?.length === 0) return null;

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials?.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials?.length) % testimonials?.length);
  };

  const current = testimonials?.[currentTestimonial];

  return (
    <section className="py-16 bg-gradient-to-br from-surface to-muted">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Icon name="Quote" size={24} color="var(--color-accent)" />
            <span className="text-accent font-semibold text-sm uppercase tracking-wide">Customer Stories</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Real stories from companies that transformed their HR operations with SEMS Pro
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Main Testimonial */}
          <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-brand-lg">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
              {/* Quote */}
              <div className="lg:col-span-2">
                <div className="mb-6">
                  <Icon name="Quote" size={32} color="var(--color-primary)" className="mb-4 opacity-20" />
                  <blockquote className="text-lg lg:text-xl text-text-primary leading-relaxed">
                    "{current?.quote}"
                  </blockquote>
                </div>

                {/* Author */}
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 rounded-full overflow-hidden shadow-brand">
                    <Image 
                      src={current?.avatar} 
                      alt={current?.author}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-bold text-text-primary">{current?.author}</div>
                    <div className="text-text-secondary">{current?.title}</div>
                    <div className="text-primary font-semibold">{current?.company}</div>
                    <div className="text-sm text-text-secondary">{current?.industry} • {current?.employees} employees</div>
                  </div>
                </div>
              </div>

              {/* Metrics */}
              <div className="space-y-4">
                <h4 className="font-bold text-text-primary mb-4">Key Results</h4>
                {current?.metrics?.map((metric, index) => (
                  <div key={index} className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-lg p-4">
                    <div className="text-2xl font-bold text-primary mb-1">{metric?.value}</div>
                    <div className="text-sm text-text-secondary">{metric?.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Navigation */}
          {testimonials?.length > 1 && (
            <div className="flex items-center justify-between mt-8">
              <button
                onClick={prevTestimonial}
                className="w-12 h-12 bg-white rounded-full shadow-brand flex items-center justify-center hover:shadow-brand-lg transition-shadow"
              >
                <Icon name="ChevronLeft" size={20} color="var(--color-primary)" />
              </button>

              <div className="flex space-x-2">
                {testimonials?.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      index === currentTestimonial ? 'bg-primary' : 'bg-border'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextTestimonial}
                className="w-12 h-12 bg-white rounded-full shadow-brand flex items-center justify-center hover:shadow-brand-lg transition-shadow"
              >
                <Icon name="ChevronRight" size={20} color="var(--color-primary)" />
              </button>
            </div>
          )}
        </div>

        {/* All Testimonials Preview */}
        {testimonials?.length > 1 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
            {testimonials?.map((testimonial, index) => (
              <div
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`bg-white rounded-lg p-6 cursor-pointer transition-all ${
                  index === currentTestimonial
                    ? 'ring-2 ring-primary shadow-brand-lg'
                    : 'hover:shadow-brand'
                }`}
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden">
                    <Image 
                      src={testimonial?.avatar} 
                      alt={testimonial?.author}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-semibold text-text-primary">{testimonial?.author}</div>
                    <div className="text-sm text-text-secondary">{testimonial?.company}</div>
                  </div>
                </div>
                <p className="text-sm text-text-secondary line-clamp-3">
                  "{testimonial?.quote?.substring(0, 120)}..."
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default IndustryTestimonials;