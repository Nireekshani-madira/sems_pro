import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const NewsletterSignup = () => {
  const [email, setEmail] = useState('');
  const [interests, setInterests] = useState([]);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const interestOptions = [
    { id: 'trends', label: 'Workforce Trends', icon: 'TrendingUp' },
    { id: 'compliance', label: 'Compliance Updates', icon: 'Shield' },
    { id: 'best-practices', label: 'Best Practices', icon: 'Star' },
    { id: 'product-updates', label: 'Product Updates', icon: 'Zap' },
    { id: 'case-studies', label: 'Case Studies', icon: 'FileText' },
    { id: 'webinars', label: 'Webinar Invites', icon: 'Video' }
  ];

  const handleInterestToggle = (interestId) => {
    setInterests(prev => 
      prev?.includes(interestId) 
        ? prev?.filter(id => id !== interestId)
        : [...prev, interestId]
    );
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (email && interests?.length > 0) {
      setIsSubscribed(true);
      // Mock subscription logic
      setTimeout(() => {
        setIsSubscribed(false);
        setEmail('');
        setInterests([]);
      }, 3000);
    }
  };

  const benefits = [
    "Weekly HR insights and trend analysis",
    "Early access to new resources and tools",
    "Exclusive webinar invitations",
    "Regulatory update summaries",
    "Best practice guides and templates"
  ];

  if (isSubscribed) {
    return (
      <section className="py-16 bg-gradient-to-br from-success/10 to-success/5">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <div className="bg-white rounded-xl shadow-brand-lg p-8">
            <div className="bg-success/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Icon name="CheckCircle" size={32} className="text-success" />
            </div>
            
            <h2 className="text-2xl font-bold text-text-primary mb-2">
              Welcome to SEMS Pro Insights!
            </h2>
            
            <p className="text-text-secondary mb-6">
              Thank you for subscribing. You'll receive your first newsletter within 24 hours with the latest HR insights and exclusive content.
            </p>
            
            <div className="bg-muted/50 rounded-lg p-4 mb-6">
              <p className="text-sm text-text-secondary">
                <strong>Subscribed:</strong> {email}
              </p>
              <p className="text-sm text-text-secondary mt-1">
                <strong>Interests:</strong> {interests?.length} topics selected
              </p>
            </div>
            
            <Button variant="outline" onClick={() => setIsSubscribed(false)}>
              Subscribe Another Email
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-gradient-to-br from-primary/5 to-secondary/5">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="bg-white rounded-xl shadow-brand-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left Side - Benefits */}
            <div className="bg-gradient-to-br from-primary to-secondary p-8 text-white">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-white/20 rounded-full p-2">
                  <Icon name="Mail" size={24} />
                </div>
                <h2 className="text-2xl font-bold">SEMS Pro Insights</h2>
              </div>
              
              <p className="text-white/90 mb-6 text-lg">
                Stay ahead with exclusive HR insights, industry trends, and expert guidance delivered to your inbox.
              </p>
              
              <div className="space-y-3 mb-6">
                {benefits?.map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <Icon name="Check" size={16} className="text-white mt-0.5 flex-shrink-0" />
                    <span className="text-white/90 text-sm">{benefit}</span>
                  </div>
                ))}
              </div>
              
              <div className="bg-white/10 rounded-lg p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-white/80">Newsletter frequency:</span>
                  <span className="text-white font-medium">Weekly</span>
                </div>
                <div className="flex items-center justify-between text-sm mt-2">
                  <span className="text-white/80">Current subscribers:</span>
                  <span className="text-white font-medium">12,500+</span>
                </div>
              </div>
            </div>
            
            {/* Right Side - Form */}
            <div className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-text-primary mb-2">
                    Subscribe to Our Newsletter
                  </h3>
                  <p className="text-text-secondary text-sm">
                    Get the latest HR insights and exclusive content delivered to your inbox
                  </p>
                </div>
                
                <Input
                  type="email"
                  label="Email Address"
                  placeholder="Enter your work email"
                  value={email}
                  onChange={(e) => setEmail(e?.target?.value)}
                  required
                  className="mb-4"
                />
                
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-3">
                    What interests you most? (Select all that apply)
                  </label>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {interestOptions?.map((option) => (
                      <button
                        key={option?.id}
                        type="button"
                        onClick={() => handleInterestToggle(option?.id)}
                        className={`flex items-center space-x-3 p-3 rounded-lg border-2 transition-all text-left ${
                          interests?.includes(option?.id)
                            ? 'border-primary bg-primary/5 text-primary' :'border-border hover:border-primary/30 text-text-secondary'
                        }`}
                      >
                        <div className={`p-1 rounded ${
                          interests?.includes(option?.id)
                            ? 'bg-primary text-white' :'bg-muted text-text-tertiary'
                        }`}>
                          <Icon name={option?.icon} size={14} />
                        </div>
                        <span className="text-sm font-medium">{option?.label}</span>
                        {interests?.includes(option?.id) && (
                          <Icon name="Check" size={14} className="ml-auto" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className="bg-muted/50 rounded-lg p-4">
                  <div className="flex items-start space-x-2">
                    <Icon name="Info" size={16} className="text-text-tertiary mt-0.5 flex-shrink-0" />
                    <div className="text-sm text-text-secondary">
                      <p className="mb-1">
                        By subscribing, you agree to receive marketing emails from SEMS Pro. 
                        You can unsubscribe at any time.
                      </p>
                      <p>
                        We respect your privacy and will never share your information with third parties.
                      </p>
                    </div>
                  </div>
                </div>
                
                <Button 
                  type="submit" 
                  variant="default" 
                  size="lg" 
                  fullWidth
                  disabled={!email || interests?.length === 0}
                >
                  Subscribe to Newsletter
                  <Icon name="ArrowRight" size={16} className="ml-2" />
                </Button>
                
                <p className="text-xs text-text-tertiary text-center">
                  Join 12,500+ HR professionals who trust SEMS Pro for industry insights
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSignup;