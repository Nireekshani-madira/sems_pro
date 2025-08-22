import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const HeroSection = () => {
  const [activeDemo, setActiveDemo] = useState('dashboard');

  const demoViews = {
    dashboard: {
      title: 'Executive Dashboard',
      description: 'Real-time workforce insights and KPI tracking',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop'
    },
    employee: {
      title: 'Employee Management',
      description: 'Streamlined onboarding and profile management',
      image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=500&fit=crop'
    },
    analytics: {
      title: 'Predictive Analytics',
      description: 'AI-powered workforce predictions and trends',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop'
    }
  };

  return (
    <section className="relative bg-gradient-to-br from-primary via-primary/95 to-secondary pt-24 pb-16 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-accent rounded-full blur-3xl"></div>
      </div>
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <Icon name="Zap" size={16} className="text-accent" />
              <span className="text-sm font-medium">AI-Powered HR Intelligence</span>
            </div>

            <h1 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              Transform Your
              <span className="block text-accent">Workforce Management</span>
            </h1>

            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Experience the next generation of HR technology with SEMS Pro's intelligent automation, 
              predictive analytics, and seamless integrations that turn your HR department into a strategic powerhouse.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button variant="secondary" size="lg" asChild>
                <Link to="/demo-request-qualification">
                  <Icon name="Play" size={20} className="mr-2" />
                  Interactive Demo
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10">
                <Icon name="Download" size={20} className="mr-2" />
                Feature Guide
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">85%</div>
                <div className="text-sm text-white/80">Time Saved</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">50+</div>
                <div className="text-sm text-white/80">Integrations</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">99.9%</div>
                <div className="text-sm text-white/80">Uptime</div>
              </div>
            </div>
          </div>

          {/* Right Demo */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-brand-lg p-6">
              {/* Demo Navigation */}
              <div className="flex space-x-2 mb-6">
                {Object.entries(demoViews)?.map(([key, view]) => (
                  <button
                    key={key}
                    onClick={() => setActiveDemo(key)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-brand ${
                      activeDemo === key
                        ? 'bg-primary text-white' :'text-text-secondary hover:bg-muted'
                    }`}
                  >
                    {view?.title}
                  </button>
                ))}
              </div>

              {/* Demo Content */}
              <div className="relative">
                <div className="aspect-video rounded-lg overflow-hidden bg-muted">
                  <Image
                    src={demoViews?.[activeDemo]?.image}
                    alt={demoViews?.[activeDemo]?.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end">
                    <div className="p-4 text-white">
                      <h3 className="font-semibold mb-1">{demoViews?.[activeDemo]?.title}</h3>
                      <p className="text-sm text-white/90">{demoViews?.[activeDemo]?.description}</p>
                    </div>
                  </div>
                </div>

                {/* Play Button Overlay */}
                <button className="absolute inset-0 flex items-center justify-center group">
                  <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-brand-lg group-hover:scale-110 transition-transform">
                    <Icon name="Play" size={24} className="text-primary ml-1" />
                  </div>
                </button>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-accent text-white px-3 py-1 rounded-full text-sm font-medium shadow-brand">
              Live Demo
            </div>
            <div className="absolute -bottom-4 -left-4 bg-success text-white px-3 py-1 rounded-full text-sm font-medium shadow-brand">
              SOC 2 Certified
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;