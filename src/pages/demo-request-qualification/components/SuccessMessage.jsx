import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SuccessMessage = ({ formData, onReset }) => {
  const demoDetails = {
    date: 'December 15, 2024',
    time: '2:00 PM EST',
    duration: '30 minutes',
    type: formData?.demoType === 'video-call' ? 'Video Call (Zoom)' : 
          formData?.demoType === 'phone-call' ? 'Phone Call' : 'In-Person Meeting',
    consultant: formData?.companySize === '1000+' ? 'Sarah Chen' : 
                formData?.technicalRole ? 'Michael Rodriguez' : 'Emily Johnson'
  };

  const nextSteps = [
    {
      icon: 'Calendar',
      title: 'Calendar Invite Sent',
      description: 'Check your email for the meeting details and calendar invitation'
    },
    {
      icon: 'FileText',
      title: 'Preparation Materials',
      description: 'We\'ll send you a brief questionnaire to make the demo more relevant'
    },
    {
      icon: 'Users',
      title: 'Meet Your Consultant',
      description: `${demoDetails?.consultant} will be your dedicated consultant for this demo`
    },
    {
      icon: 'Zap',
      title: 'Live Demo Environment',
      description: 'Experience SEMS Pro with data scenarios specific to your industry'
    }
  ];

  return (
    <div className="text-center">
      {/* Success Animation */}
      <div className="mb-8">
        <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-success to-green-600 rounded-full mb-6 animate-scale-in">
          <Icon name="Check" size={32} color="white" strokeWidth={3} />
        </div>
        <h2 className="text-3xl font-bold text-text-primary mb-4">Demo Scheduled Successfully!</h2>
        <p className="text-lg text-text-secondary max-w-2xl mx-auto">
          Thank you for your interest in SEMS Pro. We're excited to show you how our platform can transform your HR operations.
        </p>
      </div>
      {/* Demo Details Card */}
      <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-xl p-8 border border-primary/10 mb-8">
        <h3 className="text-xl font-bold text-text-primary mb-6">Your Demo Details</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          <div className="flex items-center space-x-3">
            <Icon name="Calendar" size={20} color="var(--color-primary)" />
            <div className="text-left">
              <p className="font-semibold text-text-primary">Date</p>
              <p className="text-sm text-text-secondary">{demoDetails?.date}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <Icon name="Clock" size={20} color="var(--color-primary)" />
            <div className="text-left">
              <p className="font-semibold text-text-primary">Time</p>
              <p className="text-sm text-text-secondary">{demoDetails?.time}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <Icon name="Video" size={20} color="var(--color-primary)" />
            <div className="text-left">
              <p className="font-semibold text-text-primary">Format</p>
              <p className="text-sm text-text-secondary">{demoDetails?.type}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <Icon name="Timer" size={20} color="var(--color-primary)" />
            <div className="text-left">
              <p className="font-semibold text-text-primary">Duration</p>
              <p className="text-sm text-text-secondary">{demoDetails?.duration}</p>
            </div>
          </div>
        </div>
      </div>
      {/* Next Steps */}
      <div className="bg-white rounded-xl shadow-brand-lg border border-border p-8 mb-8">
        <h3 className="text-xl font-bold text-text-primary mb-6">What Happens Next</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {nextSteps?.map((step, index) => (
            <div key={index} className="flex items-start space-x-4 text-left">
              <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-secondary to-secondary/80 rounded-lg flex items-center justify-center">
                <Icon name={step?.icon} size={20} color="white" />
              </div>
              <div>
                <h4 className="font-semibold text-text-primary mb-1">{step?.title}</h4>
                <p className="text-sm text-text-secondary">{step?.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Contact Information */}
      <div className="bg-gradient-to-r from-muted to-muted/50 rounded-xl p-6 mb-8">
        <h4 className="font-semibold text-text-primary mb-4">Need to Make Changes?</h4>
        <p className="text-sm text-text-secondary mb-4">
          If you need to reschedule or have any questions before your demo, don't hesitate to reach out.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <div className="flex items-center space-x-2">
            <Icon name="Mail" size={16} color="var(--color-secondary)" />
            <span className="text-sm text-text-secondary">demos@semspro.com</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Phone" size={16} color="var(--color-secondary)" />
            <span className="text-sm text-text-secondary">1-800-SEMS-PRO</span>
          </div>
        </div>
      </div>
      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <Button
          variant="outline"
          onClick={onReset}
          iconName="ArrowLeft"
          iconPosition="left"
        >
          Schedule Another Demo
        </Button>
        
        <Button
          variant="default"
          asChild
          iconName="Home"
          iconPosition="left"
        >
          <Link to="/homepage-hr-platform">
            Return to Homepage
          </Link>
        </Button>
        
        <Button
          variant="secondary"
          asChild
          iconName="BookOpen"
          iconPosition="left"
        >
          <Link to="/resource-center-knowledge-hub">
            Explore Resources
          </Link>
        </Button>
      </div>
      {/* Additional Resources */}
      <div className="mt-8 p-6 bg-white/50 rounded-lg border border-border">
        <h4 className="font-semibold text-text-primary mb-3">While You Wait</h4>
        <p className="text-sm text-text-secondary mb-4">
          Explore these resources to learn more about SEMS Pro and prepare for your demo
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link 
            to="/customer-success-stories" 
            className="text-sm text-secondary hover:text-primary transition-colors flex items-center space-x-1"
          >
            <Icon name="Users" size={14} />
            <span>Customer Stories</span>
          </Link>
          <Link 
            to="/product-overview-feature-showcase" 
            className="text-sm text-secondary hover:text-primary transition-colors flex items-center space-x-1"
          >
            <Icon name="Package" size={14} />
            <span>Product Features</span>
          </Link>
          <Link 
            to="/solutions-by-industry" 
            className="text-sm text-secondary hover:text-primary transition-colors flex items-center space-x-1"
          >
            <Icon name="Building2" size={14} />
            <span>Industry Solutions</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SuccessMessage;