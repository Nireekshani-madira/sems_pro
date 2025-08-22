import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CustomerSuccessCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials = [
    {
      id: 1,
      company: 'TechFlow Solutions',
      industry: 'Software Development',
      logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop&crop=center',
      customerName: 'Sarah Chen',
      customerTitle: 'VP of People Operations',
      customerImage: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=80&h=80&fit=crop&crop=face',
      quote: `SEMS Pro transformed our HR operations completely. We went from spending 20 hours a week on manual processes to just 3 hours. The automated workflows and real-time analytics have been game-changers for our growing team.`,
      metrics: [
        { label: 'Time Saved', value: '85%', icon: 'Clock' },
        { label: 'Employee Satisfaction', value: '96%', icon: 'Heart' },
        { label: 'Process Efficiency', value: '92%', icon: 'TrendingUp' }
      ],
      companySize: '150+ employees',
      implementation: '2 weeks'
    },
    {
      id: 2,
      company: 'GreenLeaf Consulting',
      industry: 'Business Consulting',
      logo: 'https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=100&h=100&fit=crop&crop=center',
      customerName: 'Michael Rodriguez',
      customerTitle: 'HR Director',
      customerImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face',
      quote: `The performance tracking module has revolutionized how we conduct reviews. Our managers now have data-driven insights that make performance conversations more meaningful and productive. ROI was evident within the first quarter.`,
      metrics: [
        { label: 'Review Efficiency', value: '78%', icon: 'Target' },
        { label: 'Manager Confidence', value: '94%', icon: 'Shield' },
        { label: 'Goal Achievement', value: '89%', icon: 'Award' }
      ],
      companySize: '75+ employees',
      implementation: '1 week'
    },
    {
      id: 3,
      company: 'Innovate Manufacturing',
      industry: 'Manufacturing',
      logo: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=100&h=100&fit=crop&crop=center',
      customerName: 'Jennifer Park',
      customerTitle: 'Chief People Officer',
      customerImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face',
      quote: `Managing a distributed workforce across multiple locations was challenging until we implemented SEMS Pro. The centralized dashboard gives us visibility into all our operations, and the mobile app keeps our field teams connected.`,
      metrics: [
        { label: 'Operational Visibility', value: '100%', icon: 'Eye' },
        { label: 'Mobile Adoption', value: '91%', icon: 'Smartphone' },
        { label: 'Communication', value: '87%', icon: 'MessageCircle' }
      ],
      companySize: '300+ employees',
      implementation: '3 weeks'
    }
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials?.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials?.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials?.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials?.length) % testimonials?.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const currentTestimonial = testimonials?.[currentSlide];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-success/10 text-success px-4 py-2 rounded-full text-sm font-medium border border-success/20 mb-6">
            <Icon name="Star" size={16} />
            <span>Customer Success Stories</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-text-primary mb-6">
            Real companies, real results with{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              SEMS Pro
            </span>
          </h2>
          
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Discover how organizations across industries have transformed their HR operations 
            and achieved measurable business outcomes.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Main Testimonial Card */}
          <div className="bg-gradient-to-br from-muted/30 to-background rounded-2xl p-8 lg:p-12 shadow-brand-lg border border-border">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div className="space-y-8">
                {/* Company Info */}
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 rounded-xl overflow-hidden shadow-brand">
                    <Image 
                      src={currentTestimonial?.logo} 
                      alt={`${currentTestimonial?.company} logo`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-text-primary">
                      {currentTestimonial?.company}
                    </h3>
                    <p className="text-text-secondary">
                      {currentTestimonial?.industry} • {currentTestimonial?.companySize}
                    </p>
                  </div>
                </div>

                {/* Quote */}
                <blockquote className="text-lg text-text-secondary leading-relaxed italic">
                  "{currentTestimonial?.quote}"
                </blockquote>

                {/* Customer Info */}
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden">
                    <Image 
                      src={currentTestimonial?.customerImage} 
                      alt={currentTestimonial?.customerName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-semibold text-text-primary">
                      {currentTestimonial?.customerName}
                    </div>
                    <div className="text-sm text-text-secondary">
                      {currentTestimonial?.customerTitle}
                    </div>
                  </div>
                </div>

                {/* Implementation Badge */}
                <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium border border-primary/20">
                  <Icon name="Zap" size={14} />
                  <span>Implemented in {currentTestimonial?.implementation}</span>
                </div>
              </div>

              {/* Right Content - Metrics */}
              <div className="space-y-6">
                <h4 className="text-xl font-bold text-text-primary mb-6">Key Results Achieved</h4>
                
                <div className="space-y-4">
                  {currentTestimonial?.metrics?.map((metric, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-white rounded-xl border border-border shadow-subtle">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Icon name={metric?.icon} size={20} className="text-primary" />
                        </div>
                        <span className="font-medium text-text-primary">{metric?.label}</span>
                      </div>
                      <div className="text-2xl font-bold text-primary">{metric?.value}</div>
                    </div>
                  ))}
                </div>

                {/* Video CTA */}
                <div className="p-6 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-xl border border-primary/20">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                      <Icon name="Play" size={20} color="white" />
                    </div>
                    <div className="flex-1">
                      <h5 className="font-semibold text-text-primary">Watch Full Case Study</h5>
                      <p className="text-sm text-text-secondary">See the complete transformation story</p>
                    </div>
                    <Icon name="ArrowRight" size={20} className="text-primary" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-8">
            {/* Slide Indicators */}
            <div className="flex items-center space-x-2">
              {testimonials?.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide 
                      ? 'bg-primary w-8' :'bg-border hover:bg-primary/50'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            {/* Arrow Controls */}
            <div className="flex items-center space-x-2">
              <button
                onClick={prevSlide}
                className="w-10 h-10 rounded-full border border-border hover:border-primary hover:bg-primary/5 flex items-center justify-center transition-all duration-300"
                aria-label="Previous testimonial"
              >
                <Icon name="ChevronLeft" size={20} className="text-text-secondary hover:text-primary" />
              </button>
              <button
                onClick={nextSlide}
                className="w-10 h-10 rounded-full border border-border hover:border-primary hover:bg-primary/5 flex items-center justify-center transition-all duration-300"
                aria-label="Next testimonial"
              >
                <Icon name="ChevronRight" size={20} className="text-text-secondary hover:text-primary" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" asChild>
            <Link to="/customer-success-stories">
              <Icon name="BookOpen" size={20} className="mr-2" />
              Read More Success Stories
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CustomerSuccessCarousel;