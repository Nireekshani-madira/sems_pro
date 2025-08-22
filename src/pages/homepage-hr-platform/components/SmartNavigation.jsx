import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SmartNavigation = () => {
  const [userBehavior, setUserBehavior] = useState({
    timeOnPage: 0,
    scrollDepth: 0,
    interactedSections: [],
    preferredContent: 'overview'
  });
  const [showSuggestions, setShowSuggestions] = useState(false);
  const location = useLocation();

  // Mock user behavior tracking
  useEffect(() => {
    const startTime = Date.now();
    
    const handleScroll = () => {
      const scrollPercent = Math.round(
        (window.scrollY / (document.documentElement?.scrollHeight - window.innerHeight)) * 100
      );
      setUserBehavior(prev => ({ ...prev, scrollDepth: Math.max(prev?.scrollDepth, scrollPercent) }));
    };

    const handleBeforeUnload = () => {
      const timeSpent = Math.round((Date.now() - startTime) / 1000);
      setUserBehavior(prev => ({ ...prev, timeOnPage: timeSpent }));
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('beforeunload', handleBeforeUnload);

    // Show suggestions after user has been on page for 30 seconds
    const suggestionTimer = setTimeout(() => {
      setShowSuggestions(true);
    }, 30000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('beforeunload', handleBeforeUnload);
      clearTimeout(suggestionTimer);
    };
  }, []);

  const getPersonalizedSuggestions = () => {
    const { scrollDepth, timeOnPage } = userBehavior;
    
    if (scrollDepth > 80 && timeOnPage > 60) {
      return [
        {
          title: 'Ready to see SEMS Pro in action?',
          description: 'You\'ve explored our features - let\'s show you how they work',
          cta: 'Request Demo',
          link: '/demo-request-qualification',
          icon: 'Play',
          priority: 'high'
        },
        {
          title: 'Download our ROI Calculator',
          description: 'Calculate potential savings for your organization',
          cta: 'Get Calculator',
          link: '/resource-center-knowledge-hub',
          icon: 'Calculator',
          priority: 'medium'
        }
      ];
    } else if (scrollDepth > 50) {
      return [
        {
          title: 'Explore detailed features',
          description: 'See all modules and capabilities in depth',
          cta: 'View Features',
          link: '/product-overview-feature-showcase',
          icon: 'Eye',
          priority: 'medium'
        },
        {
          title: 'Read success stories',
          description: 'See how companies like yours transformed HR',
          cta: 'Success Stories',
          link: '/customer-success-stories',
          icon: 'Star',
          priority: 'medium'
        }
      ];
    } else {
      return [
        {
          title: 'Find your industry solution',
          description: 'Discover tailored solutions for your business type',
          cta: 'Browse Solutions',
          link: '/solutions-by-industry',
          icon: 'Target',
          priority: 'low'
        }
      ];
    }
  };

  const suggestions = getPersonalizedSuggestions();
  const highPrioritySuggestion = suggestions?.find(s => s?.priority === 'high');

  if (!showSuggestions) return null;

  return (
    <>
      {/* Floating Action Button */}
      {highPrioritySuggestion && (
        <div className="fixed bottom-6 right-6 z-40 animate-slide-up">
          <div className="bg-white rounded-2xl shadow-brand-lg border border-border p-6 max-w-sm">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center flex-shrink-0">
                <Icon name={highPrioritySuggestion?.icon} size={20} color="white" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-text-primary mb-1">
                  {highPrioritySuggestion?.title}
                </h4>
                <p className="text-sm text-text-secondary mb-4">
                  {highPrioritySuggestion?.description}
                </p>
                <div className="flex items-center space-x-2">
                  <Button variant="default" size="sm" asChild>
                    <Link to={highPrioritySuggestion?.link}>
                      {highPrioritySuggestion?.cta}
                    </Link>
                  </Button>
                  <button
                    onClick={() => setShowSuggestions(false)}
                    className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center transition-colors"
                    aria-label="Dismiss suggestion"
                  >
                    <Icon name="X" size={16} className="text-text-secondary" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Contextual Sidebar */}
      <div className="fixed top-1/2 right-0 transform -translate-y-1/2 z-30">
        <div className="bg-white rounded-l-2xl shadow-brand-lg border border-r-0 border-border p-4 space-y-3">
          <div className="text-xs font-semibold text-text-secondary uppercase tracking-wide mb-3">
            Next Steps
          </div>
          
          {suggestions?.slice(0, 3)?.map((suggestion, index) => (
            <Link
              key={index}
              to={suggestion?.link}
              className="flex items-center space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors group"
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                suggestion?.priority === 'high' ?'bg-primary/10 text-primary' :'bg-muted text-text-secondary'
              }`}>
                <Icon name={suggestion?.icon} size={16} />
              </div>
              <div className="hidden group-hover:block animate-slide-up">
                <div className="text-sm font-medium text-text-primary whitespace-nowrap">
                  {suggestion?.cta}
                </div>
              </div>
            </Link>
          ))}
          
          {/* Progress Indicator */}
          <div className="pt-3 border-t border-border">
            <div className="flex items-center space-x-2 text-xs text-text-secondary">
              <Icon name="Eye" size={12} />
              <span>{userBehavior?.scrollDepth}% explored</span>
            </div>
            <div className="w-full bg-muted rounded-full h-1 mt-2">
              <div 
                className="bg-primary h-1 rounded-full transition-all duration-300"
                style={{ width: `${userBehavior?.scrollDepth}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>
      {/* Smart Breadcrumbs */}
      <div className="fixed top-20 left-6 z-30 bg-white/95 backdrop-blur-sm rounded-full px-4 py-2 shadow-brand border border-border">
        <div className="flex items-center space-x-2 text-sm">
          <Icon name="Home" size={14} className="text-primary" />
          <Icon name="ChevronRight" size={12} className="text-text-secondary" />
          <span className="text-text-secondary">Homepage</span>
          
          {userBehavior?.scrollDepth > 50 && (
            <>
              <Icon name="ChevronRight" size={12} className="text-text-secondary" />
              <span className="text-primary font-medium">Engaged Visitor</span>
            </>
          )}
        </div>
      </div>
      {/* Bottom Navigation Bar for Mobile */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-border shadow-brand-lg lg:hidden">
        <div className="grid grid-cols-4 gap-1 p-2">
          {[
            { name: 'Features', link: '/product-overview-feature-showcase', icon: 'Package' },
            { name: 'Solutions', link: '/solutions-by-industry', icon: 'Target' },
            { name: 'Stories', link: '/customer-success-stories', icon: 'Star' },
            { name: 'Demo', link: '/demo-request-qualification', icon: 'Play' }
          ]?.map((item) => (
            <Link
              key={item?.name}
              to={item?.link}
              className="flex flex-col items-center space-y-1 p-3 rounded-lg hover:bg-muted/50 transition-colors"
            >
              <Icon name={item?.icon} size={20} className="text-text-secondary" />
              <span className="text-xs text-text-secondary font-medium">{item?.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};

export default SmartNavigation;