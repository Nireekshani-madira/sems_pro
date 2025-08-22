import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const ReferenceRequestForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    title: '',
    companySize: '',
    industry: '',
    useCase: '',
    timeline: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const companySizeOptions = [
    { value: '10-50', label: '10-50 employees' },
    { value: '51-200', label: '51-200 employees' },
    { value: '201-500', label: '201-500 employees' },
    { value: '500+', label: '500+ employees' }
  ];

  const industryOptions = [
    { value: 'technology', label: 'Technology' },
    { value: 'healthcare', label: 'Healthcare' },
    { value: 'finance', label: 'Finance' },
    { value: 'retail', label: 'Retail' },
    { value: 'manufacturing', label: 'Manufacturing' },
    { value: 'education', label: 'Education' },
    { value: 'other', label: 'Other' }
  ];

  const useCaseOptions = [
    { value: 'automation', label: 'Process Automation' },
    { value: 'analytics', label: 'HR Analytics' },
    { value: 'compliance', label: 'Compliance Management' },
    { value: 'performance', label: 'Performance Tracking' },
    { value: 'onboarding', label: 'Employee Onboarding' },
    { value: 'scheduling', label: 'Shift Management' }
  ];

  const timelineOptions = [
    { value: 'immediate', label: 'Immediate (within 1 week)' },
    { value: '1-2weeks', label: '1-2 weeks' },
    { value: '2-4weeks', label: '2-4 weeks' },
    { value: '1-2months', label: '1-2 months' },
    { value: 'flexible', label: 'Flexible timeline' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Icon name="CheckCircle" size={32} className="text-success" />
            </div>
            <h2 className="text-3xl font-bold text-text-primary mb-4">
              Reference Request Submitted!
            </h2>
            <p className="text-lg text-text-secondary mb-8 max-w-2xl mx-auto">
              Thank you for your interest in speaking with our customers. Our team will review your request and connect you with a relevant reference within 2 business days.
            </p>
            <div className="bg-muted rounded-xl p-6 max-w-md mx-auto">
              <h3 className="font-semibold text-text-primary mb-4">What happens next?</h3>
              <div className="space-y-3 text-left">
                <div className="flex items-start space-x-3">
                  <Icon name="Clock" size={16} className="text-secondary mt-0.5" />
                  <span className="text-sm text-text-secondary">We'll review your request within 24 hours</span>
                </div>
                <div className="flex items-start space-x-3">
                  <Icon name="Users" size={16} className="text-secondary mt-0.5" />
                  <span className="text-sm text-text-secondary">Match you with a similar customer reference</span>
                </div>
                <div className="flex items-start space-x-3">
                  <Icon name="Phone" size={16} className="text-secondary mt-0.5" />
                  <span className="text-sm text-text-secondary">Coordinate a convenient time for connection</span>
                </div>
              </div>
            </div>
            <Button 
              variant="default" 
              className="mt-8"
              onClick={() => {
                setIsSubmitted(false);
                setFormData({
                  name: '', email: '', company: '', title: '', companySize: '',
                  industry: '', useCase: '', timeline: '', message: ''
                });
              }}
            >
              Submit Another Request
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary rounded-full px-4 py-2 mb-4">
            <Icon name="MessageCircle" size={16} />
            <span className="text-sm font-medium">Customer References</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            Speak Directly with Our Customers
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Get firsthand insights from organizations similar to yours. We'll connect you with relevant customer references who can share their SEMS Pro experience.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Benefits */}
          <div className="lg:col-span-1">
            <div className="bg-muted rounded-xl p-6 sticky top-8">
              <h3 className="font-semibold text-text-primary mb-6">Why speak with our customers?</h3>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-success/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon name="CheckCircle" size={16} className="text-success" />
                  </div>
                  <div>
                    <h4 className="font-medium text-text-primary mb-1">Unbiased Insights</h4>
                    <p className="text-sm text-text-secondary">Get honest feedback about implementation challenges and successes</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon name="Users" size={16} className="text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-text-primary mb-1">Similar Use Cases</h4>
                    <p className="text-sm text-text-secondary">Connect with organizations facing similar HR challenges</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon name="TrendingUp" size={16} className="text-accent" />
                  </div>
                  <div>
                    <h4 className="font-medium text-text-primary mb-1">Real ROI Data</h4>
                    <p className="text-sm text-text-secondary">Learn about actual time savings and cost reductions achieved</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon name="Shield" size={16} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-text-primary mb-1">Confidential</h4>
                    <p className="text-sm text-text-secondary">All conversations are private and voluntary from both sides</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-white rounded-lg border border-border">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="Clock" size={16} className="text-text-secondary" />
                  <span className="text-sm font-medium text-text-primary">Response Time</span>
                </div>
                <p className="text-sm text-text-secondary">
                  We typically connect you with a reference within <strong>2 business days</strong>
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-brand border border-border p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="Full Name"
                  type="text"
                  required
                  value={formData?.name}
                  onChange={(e) => handleInputChange('name', e?.target?.value)}
                  placeholder="Enter your full name"
                />

                <Input
                  label="Email Address"
                  type="email"
                  required
                  value={formData?.email}
                  onChange={(e) => handleInputChange('email', e?.target?.value)}
                  placeholder="your.email@company.com"
                />

                <Input
                  label="Company Name"
                  type="text"
                  required
                  value={formData?.company}
                  onChange={(e) => handleInputChange('company', e?.target?.value)}
                  placeholder="Your company name"
                />

                <Input
                  label="Job Title"
                  type="text"
                  required
                  value={formData?.title}
                  onChange={(e) => handleInputChange('title', e?.target?.value)}
                  placeholder="Your job title"
                />

                <Select
                  label="Company Size"
                  required
                  options={companySizeOptions}
                  value={formData?.companySize}
                  onChange={(value) => handleInputChange('companySize', value)}
                  placeholder="Select company size"
                />

                <Select
                  label="Industry"
                  required
                  options={industryOptions}
                  value={formData?.industry}
                  onChange={(value) => handleInputChange('industry', value)}
                  placeholder="Select your industry"
                />

                <Select
                  label="Primary Use Case"
                  required
                  options={useCaseOptions}
                  value={formData?.useCase}
                  onChange={(value) => handleInputChange('useCase', value)}
                  placeholder="What's your main interest?"
                />

                <Select
                  label="Timeline"
                  required
                  options={timelineOptions}
                  value={formData?.timeline}
                  onChange={(value) => handleInputChange('timeline', value)}
                  placeholder="When do you need to connect?"
                />
              </div>

              <div className="mt-6">
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Additional Message <span className="text-text-tertiary">(Optional)</span>
                </label>
                <textarea
                  value={formData?.message}
                  onChange={(e) => handleInputChange('message', e?.target?.value)}
                  placeholder="Any specific questions or requirements you'd like to discuss with the reference?"
                  rows={4}
                  className="w-full px-3 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary resize-none"
                />
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Button
                  type="submit"
                  variant="default"
                  loading={isSubmitting}
                  iconName="Send"
                  iconPosition="left"
                  className="flex-1"
                >
                  {isSubmitting ? 'Submitting Request...' : 'Request Customer Reference'}
                </Button>
                
                <Button
                  type="button"
                  variant="outline"
                  iconName="Calendar"
                  iconPosition="left"
                  className="flex-1"
                >
                  Schedule Demo Instead
                </Button>
              </div>

              <p className="text-xs text-text-tertiary mt-4 text-center">
                By submitting this form, you agree to our privacy policy. We'll only use your information to connect you with relevant customer references.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReferenceRequestForm;