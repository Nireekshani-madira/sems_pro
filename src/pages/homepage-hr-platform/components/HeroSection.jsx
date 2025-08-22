import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

import Button from '../../../components/ui/Button';

const HeroSection = () => {
  const [selectedRole, setSelectedRole] = useState('hr-admin');

  const roles = [
    {
      id: 'hr-admin',
      title: 'HR Admin',
      icon: 'UserCheck',
      description: 'Streamline operations & compliance',
      color: 'from-primary to-primary/80'
    },
    {
      id: 'manager',
      title: 'Manager',
      icon: 'Users',
      description: 'Lead teams with data insights',
      color: 'from-secondary to-secondary/80'
    },
    {
      id: 'employee',
      title: 'Employee',
      icon: 'User',
      description: 'Self-service & engagement',
      color: 'from-accent to-accent/80'
    }
  ];

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-background via-muted/30 to-background pt-20 pb-16 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      <div className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-br from-secondary/20 to-accent/20 rounded-full blur-3xl animate-pulse-subtle"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-3xl animate-pulse-subtle"></div>
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium border border-primary/20">
                <Icon name="Sparkles" size={16} />
                <span>Trusted by 500+ Growing Companies</span>
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold text-text-primary leading-tight">
                Transform HR from{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">
                  administrative burden
                </span>{' '}
                to strategic advantage
              </h1>
              
              <p className="text-xl text-text-secondary leading-relaxed max-w-2xl">
                SEMS Pro empowers organizations to make data-driven decisions about their most valuable asset—their people. 
                Experience intelligent automation that puts people first.
              </p>
            </div>

            {/* Role Selection */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-text-primary">Choose your role to get started:</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {roles?.map((role) => (
                  <button
                    key={role?.id}
                    onClick={() => setSelectedRole(role?.id)}
                    className={`p-4 rounded-xl border-2 transition-all duration-300 text-left ${
                      selectedRole === role?.id
                        ? 'border-primary bg-primary/5 shadow-brand'
                        : 'border-border hover:border-primary/50 hover:bg-muted/50'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${role?.color} flex items-center justify-center`}>
                        <Icon name={role?.icon} size={20} color="white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-text-primary">{role?.title}</h4>
                        <p className="text-sm text-text-secondary">{role?.description}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="default" size="lg" className="flex-1 sm:flex-none" asChild>
                <Link to="/demo-request-qualification">
                  <Icon name="Play" size={20} className="mr-2" />
                  Start Free Trial
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="flex-1 sm:flex-none" asChild>
                <Link to="/demo-request-qualification">
                  <Icon name="Calendar" size={20} className="mr-2" />
                  Request Custom Demo
                </Link>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center space-x-6 pt-4">
              <div className="flex items-center space-x-2 text-sm text-text-secondary">
                <Icon name="Shield" size={16} className="text-success" />
                <span>SOC 2 Compliant</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-text-secondary">
                <Icon name="Clock" size={16} className="text-success" />
                <span>24/7 Support</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-text-secondary">
                <Icon name="Zap" size={16} className="text-success" />
                <span>5-min Setup</span>
              </div>
            </div>
          </div>

          {/* Right Content - Dashboard Preview */}
          <div className="relative animate-scale-in">
            <div className="relative bg-white rounded-2xl shadow-brand-lg border border-border overflow-hidden">
              {/* Dashboard Header */}
              <div className="bg-gradient-to-r from-primary to-secondary p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-semibold">Workforce Intelligence Dashboard</h3>
                    <p className="text-white/80 text-sm">Real-time insights for strategic decisions</p>
                  </div>
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Icon name="BarChart3" size={24} color="white" />
                  </div>
                </div>
              </div>

              {/* Dashboard Content */}
              <div className="p-6 space-y-6">
                {/* Metrics Row */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-success/10 rounded-lg border border-success/20">
                    <div className="text-2xl font-bold text-success">94%</div>
                    <div className="text-sm text-text-secondary">Employee Satisfaction</div>
                  </div>
                  <div className="text-center p-4 bg-primary/10 rounded-lg border border-primary/20">
                    <div className="text-2xl font-bold text-primary">87%</div>
                    <div className="text-sm text-text-secondary">Admin Time Saved</div>
                  </div>
                  <div className="text-center p-4 bg-accent/10 rounded-lg border border-accent/20">
                    <div className="text-2xl font-bold text-accent">50+</div>
                    <div className="text-sm text-text-secondary">Integrations</div>
                  </div>
                </div>

                {/* Chart Placeholder */}
                <div className="h-32 bg-gradient-to-r from-muted/50 to-muted rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <Icon name="TrendingUp" size={32} className="text-primary mx-auto mb-2" />
                    <p className="text-sm text-text-secondary">Interactive Analytics Preview</p>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
                    <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                      <Icon name="UserPlus" size={16} className="text-primary" />
                    </div>
                    <div>
                      <div className="text-sm font-medium">New Hires</div>
                      <div className="text-xs text-text-secondary">12 this month</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
                    <div className="w-8 h-8 bg-secondary/20 rounded-lg flex items-center justify-center">
                      <Icon name="Calendar" size={16} className="text-secondary" />
                    </div>
                    <div>
                      <div className="text-sm font-medium">Leave Requests</div>
                      <div className="text-xs text-text-secondary">5 pending</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-accent to-accent/80 rounded-full flex items-center justify-center shadow-brand animate-pulse-subtle">
              <Icon name="Sparkles" size={24} color="white" />
            </div>
            <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-br from-secondary to-secondary/80 rounded-full flex items-center justify-center shadow-brand animate-pulse-subtle">
              <Icon name="Zap" size={16} color="white" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;