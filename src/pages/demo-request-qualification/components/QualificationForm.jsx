import React, { useState } from 'react';

import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const QualificationForm = ({ onSubmit }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Basic Information
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    jobTitle: '',
    
    // Company Details
    companySize: '',
    industry: '',
    currentSystem: '',
    
    // Use Cases & Pain Points
    primaryUseCase: '',
    painPoints: [],
    
    // Technical Requirements
    integrationNeeds: [],
    technicalRole: false,
    
    // Demo Preferences
    demoType: '',
    timePreference: '',
    timezone: '',
    
    // Additional Information
    budget: '',
    timeline: '',
    additionalNotes: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const companySizeOptions = [
    { value: '1-10', label: '1-10 employees' },
    { value: '11-50', label: '11-50 employees' },
    { value: '51-200', label: '51-200 employees' },
    { value: '201-500', label: '201-500 employees' },
    { value: '501-1000', label: '501-1000 employees' },
    { value: '1000+', label: '1000+ employees' }
  ];

  const industryOptions = [
    { value: 'technology', label: 'Technology & Software' },
    { value: 'healthcare', label: 'Healthcare & Medical' },
    { value: 'finance', label: 'Finance & Banking' },
    { value: 'manufacturing', label: 'Manufacturing' },
    { value: 'retail', label: 'Retail & E-commerce' },
    { value: 'education', label: 'Education' },
    { value: 'consulting', label: 'Consulting & Services' },
    { value: 'nonprofit', label: 'Non-profit' },
    { value: 'other', label: 'Other' }
  ];

  const currentSystemOptions = [
    { value: 'none', label: 'No current HR system' },
    { value: 'spreadsheets', label: 'Excel/Google Sheets' },
    { value: 'bamboohr', label: 'BambooHR' },
    { value: 'workday', label: 'Workday' },
    { value: 'adp', label: 'ADP' },
    { value: 'gusto', label: 'Gusto' },
    { value: 'namely', label: 'Namely' },
    { value: 'other', label: 'Other HRIS' }
  ];

  const useCaseOptions = [
    { value: 'employee-management', label: 'Employee Data Management' },
    { value: 'leave-management', label: 'Leave & Time Off Management' },
    { value: 'performance', label: 'Performance Management' },
    { value: 'recruitment', label: 'Recruitment & Onboarding' },
    { value: 'payroll', label: 'Payroll Integration' },
    { value: 'analytics', label: 'HR Analytics & Reporting' },
    { value: 'compliance', label: 'Compliance Management' }
  ];

  const painPointOptions = [
    { value: 'manual-processes', label: 'Too many manual processes' },
    { value: 'data-scattered', label: 'Employee data scattered across systems' },
    { value: 'reporting-difficult', label: 'Difficult to generate reports' },
    { value: 'compliance-tracking', label: 'Hard to track compliance' },
    { value: 'employee-experience', label: 'Poor employee self-service experience' },
    { value: 'integration-issues', label: 'Integration challenges with other tools' },
    { value: 'scalability', label: 'Current system doesn\'t scale' }
  ];

  const integrationOptions = [
    { value: 'slack', label: 'Slack' },
    { value: 'microsoft-teams', label: 'Microsoft Teams' },
    { value: 'google-workspace', label: 'Google Workspace' },
    { value: 'office365', label: 'Office 365' },
    { value: 'salesforce', label: 'Salesforce' },
    { value: 'jira', label: 'Jira' },
    { value: 'quickbooks', label: 'QuickBooks' },
    { value: 'sap', label: 'SAP' }
  ];

  const demoTypeOptions = [
    { value: 'video-call', label: 'Video Call (Zoom/Teams)' },
    { value: 'phone-call', label: 'Phone Call' },
    { value: 'in-person', label: 'In-Person Meeting' }
  ];

  const timePreferenceOptions = [
    { value: 'morning', label: 'Morning (9 AM - 12 PM)' },
    { value: 'afternoon', label: 'Afternoon (12 PM - 5 PM)' },
    { value: 'evening', label: 'Evening (5 PM - 7 PM)' }
  ];

  const budgetOptions = [
    { value: 'under-5k', label: 'Under $5,000/year' },
    { value: '5k-15k', label: '$5,000 - $15,000/year' },
    { value: '15k-50k', label: '$15,000 - $50,000/year' },
    { value: '50k-100k', label: '$50,000 - $100,000/year' },
    { value: 'over-100k', label: 'Over $100,000/year' },
    { value: 'not-sure', label: 'Not sure yet' }
  ];

  const timelineOptions = [
    { value: 'immediate', label: 'Immediate (within 1 month)' },
    { value: '1-3-months', label: '1-3 months' },
    { value: '3-6-months', label: '3-6 months' },
    { value: '6-12-months', label: '6-12 months' },
    { value: 'exploring', label: 'Just exploring options' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleCheckboxChange = (field, value, checked) => {
    setFormData(prev => ({
      ...prev,
      [field]: checked 
        ? [...prev?.[field], value]
        : prev?.[field]?.filter(item => item !== value)
    }));
  };

  const validateStep = (step) => {
    const newErrors = {};
    
    switch (step) {
      case 1:
        if (!formData?.firstName?.trim()) newErrors.firstName = 'First name is required';
        if (!formData?.lastName?.trim()) newErrors.lastName = 'Last name is required';
        if (!formData?.email?.trim()) newErrors.email = 'Email is required';
        if (!formData?.company?.trim()) newErrors.company = 'Company name is required';
        if (!formData?.jobTitle?.trim()) newErrors.jobTitle = 'Job title is required';
        break;
      case 2:
        if (!formData?.companySize) newErrors.companySize = 'Company size is required';
        if (!formData?.industry) newErrors.industry = 'Industry is required';
        break;
      case 3:
        if (!formData?.primaryUseCase) newErrors.primaryUseCase = 'Primary use case is required';
        if (formData?.painPoints?.length === 0) newErrors.painPoints = 'Please select at least one pain point';
        break;
      case 4:
        if (!formData?.demoType) newErrors.demoType = 'Demo type preference is required';
        if (!formData?.timePreference) newErrors.timePreference = 'Time preference is required';
        break;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 5));
    }
  };

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateStep(currentStep)) return;
    
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      onSubmit(formData);
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStepTitle = () => {
    switch (currentStep) {
      case 1: return 'Basic Information';
      case 2: return 'Company Details';
      case 3: return 'Use Cases & Pain Points';
      case 4: return 'Demo Preferences';
      case 5: return 'Additional Information';
      default: return '';
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="First Name"
                type="text"
                placeholder="Enter your first name"
                value={formData?.firstName}
                onChange={(e) => handleInputChange('firstName', e?.target?.value)}
                error={errors?.firstName}
                required
              />
              <Input
                label="Last Name"
                type="text"
                placeholder="Enter your last name"
                value={formData?.lastName}
                onChange={(e) => handleInputChange('lastName', e?.target?.value)}
                error={errors?.lastName}
                required
              />
            </div>
            <Input
              label="Business Email"
              type="email"
              placeholder="Enter your business email"
              value={formData?.email}
              onChange={(e) => handleInputChange('email', e?.target?.value)}
              error={errors?.email}
              required
            />
            <Input
              label="Phone Number"
              type="tel"
              placeholder="Enter your phone number"
              value={formData?.phone}
              onChange={(e) => handleInputChange('phone', e?.target?.value)}
              error={errors?.phone}
            />
            <Input
              label="Company Name"
              type="text"
              placeholder="Enter your company name"
              value={formData?.company}
              onChange={(e) => handleInputChange('company', e?.target?.value)}
              error={errors?.company}
              required
            />
            <Input
              label="Job Title"
              type="text"
              placeholder="Enter your job title"
              value={formData?.jobTitle}
              onChange={(e) => handleInputChange('jobTitle', e?.target?.value)}
              error={errors?.jobTitle}
              required
            />
          </div>
        );
        
      case 2:
        return (
          <div className="space-y-6">
            <Select
              label="Company Size"
              placeholder="Select your company size"
              options={companySizeOptions}
              value={formData?.companySize}
              onChange={(value) => handleInputChange('companySize', value)}
              error={errors?.companySize}
              required
            />
            <Select
              label="Industry"
              placeholder="Select your industry"
              options={industryOptions}
              value={formData?.industry}
              onChange={(value) => handleInputChange('industry', value)}
              error={errors?.industry}
              required
              searchable
            />
            <Select
              label="Current HR System"
              placeholder="Select your current system"
              options={currentSystemOptions}
              value={formData?.currentSystem}
              onChange={(value) => handleInputChange('currentSystem', value)}
              description="What system do you currently use for HR management?"
            />
          </div>
        );
        
      case 3:
        return (
          <div className="space-y-6">
            <Select
              label="Primary Use Case"
              placeholder="Select your primary use case"
              options={useCaseOptions}
              value={formData?.primaryUseCase}
              onChange={(value) => handleInputChange('primaryUseCase', value)}
              error={errors?.primaryUseCase}
              required
              description="What's the main reason you're looking for an HR system?"
            />
            <div>
              <label className="block text-sm font-medium text-text-primary mb-3">
                Current Pain Points <span className="text-red-500">*</span>
              </label>
              <p className="text-sm text-text-secondary mb-4">Select all that apply to your current situation</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {painPointOptions?.map((option) => (
                  <Checkbox
                    key={option?.value}
                    label={option?.label}
                    checked={formData?.painPoints?.includes(option?.value)}
                    onChange={(e) => handleCheckboxChange('painPoints', option?.value, e?.target?.checked)}
                  />
                ))}
              </div>
              {errors?.painPoints && (
                <p className="mt-2 text-sm text-red-600">{errors?.painPoints}</p>
              )}
            </div>
            <div>
              <Checkbox
                label="I have technical decision-making authority"
                description="Check this if you're involved in technical integration decisions"
                checked={formData?.technicalRole}
                onChange={(e) => handleInputChange('technicalRole', e?.target?.checked)}
              />
            </div>
            {formData?.technicalRole && (
              <div>
                <label className="block text-sm font-medium text-text-primary mb-3">
                  Integration Requirements
                </label>
                <p className="text-sm text-text-secondary mb-4">Which tools do you need to integrate with?</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {integrationOptions?.map((option) => (
                    <Checkbox
                      key={option?.value}
                      label={option?.label}
                      checked={formData?.integrationNeeds?.includes(option?.value)}
                      onChange={(e) => handleCheckboxChange('integrationNeeds', option?.value, e?.target?.checked)}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        );
        
      case 4:
        return (
          <div className="space-y-6">
            <Select
              label="Preferred Demo Format"
              placeholder="Select your preference"
              options={demoTypeOptions}
              value={formData?.demoType}
              onChange={(value) => handleInputChange('demoType', value)}
              error={errors?.demoType}
              required
              description="How would you like to attend the demo?"
            />
            <Select
              label="Time Preference"
              placeholder="Select your preferred time"
              options={timePreferenceOptions}
              value={formData?.timePreference}
              onChange={(value) => handleInputChange('timePreference', value)}
              error={errors?.timePreference}
              required
              description="What time of day works best for you?"
            />
            <Input
              label="Timezone"
              type="text"
              placeholder="e.g., EST, PST, GMT"
              value={formData?.timezone}
              onChange={(e) => handleInputChange('timezone', e?.target?.value)}
              description="We'll automatically detect your timezone, but you can specify if needed"
            />
          </div>
        );
        
      case 5:
        return (
          <div className="space-y-6">
            <Select
              label="Budget Range"
              placeholder="Select your budget range"
              options={budgetOptions}
              value={formData?.budget}
              onChange={(value) => handleInputChange('budget', value)}
              description="This helps us recommend the right plan for you"
            />
            <Select
              label="Implementation Timeline"
              placeholder="Select your timeline"
              options={timelineOptions}
              value={formData?.timeline}
              onChange={(value) => handleInputChange('timeline', value)}
              description="When are you looking to implement a new HR system?"
            />
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Additional Notes
              </label>
              <textarea
                className="w-full px-3 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors resize-none"
                rows={4}
                placeholder="Any specific questions or requirements you'd like us to address during the demo?"
                value={formData?.additionalNotes}
                onChange={(e) => handleInputChange('additionalNotes', e?.target?.value)}
              />
            </div>
          </div>
        );
        
      default:
        return null;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-brand-lg border border-border p-8">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-text-primary">Request Your Demo</h2>
          <span className="text-sm text-text-secondary">Step {currentStep} of 5</span>
        </div>
        
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-300"
            style={{ width: `${(currentStep / 5) * 100}%` }}
          />
        </div>
        
        <h3 className="text-lg font-semibold text-text-primary mt-4">{getStepTitle()}</h3>
      </div>

      <form onSubmit={handleSubmit}>
        {renderStep()}
        
        {/* Navigation Buttons */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
          <Button
            type="button"
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 1}
            iconName="ChevronLeft"
            iconPosition="left"
          >
            Previous
          </Button>
          
          {currentStep < 5 ? (
            <Button
              type="button"
              variant="default"
              onClick={handleNext}
              iconName="ChevronRight"
              iconPosition="right"
            >
              Next Step
            </Button>
          ) : (
            <Button
              type="submit"
              variant="default"
              loading={isSubmitting}
              iconName="Calendar"
              iconPosition="left"
            >
              {isSubmitting ? 'Scheduling Demo...' : 'Schedule Demo'}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
};

export default QualificationForm;