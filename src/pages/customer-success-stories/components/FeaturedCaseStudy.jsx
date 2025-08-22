import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const FeaturedCaseStudy = () => {
  const [activeTab, setActiveTab] = useState('challenge');

  const caseStudy = {
    company: "TechFlow Solutions",
    industry: "Software Development",
    size: "150 employees",
    logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=80&fit=crop&crop=center",
    heroImage: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=400&fit=crop&crop=center",
    testimonial: {
      quote: "SEMS Pro transformed our HR operations from a time-consuming burden into a strategic advantage. The automation features alone saved us 30 hours per week.",
      author: "Sarah Chen",
      title: "VP of People Operations",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=80&h=80&fit=crop&crop=face"
    },
    metrics: [
      { label: "Time Saved", value: "75%", icon: "Clock", color: "text-success" },
      { label: "Employee Satisfaction", value: "+40pts", icon: "Heart", color: "text-accent" },
      { label: "Process Efficiency", value: "3x", icon: "Zap", color: "text-secondary" },
      { label: "Implementation Time", value: "6 weeks", icon: "Calendar", color: "text-primary" }
    ],
    tabs: {
      challenge: {
        title: "The Challenge",
        icon: "AlertTriangle",
        content: `TechFlow Solutions was experiencing rapid growth, scaling from 50 to 150 employees in just 18 months. Their manual HR processes were breaking down:\n\n• 40+ hours weekly spent on administrative tasks\n• Inconsistent performance review processes\n• Difficulty tracking employee development\n• Compliance concerns with growing regulations\n• Poor visibility into workforce analytics\n\nThe HR team was overwhelmed, and employee satisfaction was declining due to slow response times and inconsistent experiences.`
      },
      solution: {
        title: "The Solution",
        icon: "CheckCircle",
        content: `SEMS Pro provided a comprehensive transformation through:\n\n• Automated workflow engine for routine HR tasks\n• Integrated performance management system\n• Real-time analytics dashboard for data-driven decisions\n• Compliance automation with regulatory updates\n• Self-service employee portal\n• Mobile app for managers and employees\n\nThe implementation included custom integrations with their existing Slack workspace and project management tools, ensuring seamless adoption across the organization.`
      },
      results: {
        title: "The Results",
        icon: "TrendingUp",
        content: `Within 6 months of implementation, TechFlow achieved remarkable results:\n\n• 75% reduction in HR administrative time\n• 40-point increase in employee satisfaction scores\n• 3x improvement in process efficiency\n• 95% employee adoption rate within first month\n• $180,000 annual cost savings\n• 50% faster onboarding process\n\nThe HR team now focuses on strategic initiatives rather than administrative tasks, and employees report significantly improved experiences across all touchpoints.`
      }
    }
  };

  const tabs = Object.entries(caseStudy?.tabs);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-accent/10 text-accent rounded-full px-4 py-2 mb-4">
            <Icon name="Star" size={16} />
            <span className="text-sm font-medium">Featured Success Story</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            How TechFlow Solutions Transformed Their HR Operations
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            A comprehensive case study showing 75% time savings and 40-point satisfaction improvement
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Company Info & Image */}
          <div className="space-y-6">
            <div className="bg-muted rounded-xl p-6">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-16 h-16 bg-white rounded-lg p-2 overflow-hidden">
                  <Image 
                    src={caseStudy?.logo} 
                    alt={`${caseStudy?.company} logo`}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-text-primary">{caseStudy?.company}</h3>
                  <p className="text-text-secondary">{caseStudy?.industry} • {caseStudy?.size}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                {caseStudy?.metrics?.map((metric, index) => (
                  <div key={index} className="text-center">
                    <div className={`text-2xl font-bold ${metric?.color} mb-1`}>
                      {metric?.value}
                    </div>
                    <div className="text-sm text-text-secondary flex items-center justify-center">
                      <Icon name={metric?.icon} size={14} className="mr-1" />
                      {metric?.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl overflow-hidden shadow-brand">
              <Image 
                src={caseStudy?.heroImage} 
                alt="TechFlow Solutions team collaboration"
                className="w-full h-64 object-cover"
              />
            </div>

            {/* Testimonial */}
            <div className="bg-primary/5 rounded-xl p-6 border-l-4 border-primary">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                  <Image 
                    src={caseStudy?.testimonial?.avatar} 
                    alt={caseStudy?.testimonial?.author}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <blockquote className="text-text-primary italic mb-3">
                    "{caseStudy?.testimonial?.quote}"
                  </blockquote>
                  <div>
                    <div className="font-semibold text-text-primary">{caseStudy?.testimonial?.author}</div>
                    <div className="text-sm text-text-secondary">{caseStudy?.testimonial?.title}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tabbed Content */}
          <div className="space-y-6">
            {/* Tab Navigation */}
            <div className="flex space-x-1 bg-muted rounded-lg p-1">
              {tabs?.map(([key, tab]) => (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-md text-sm font-medium transition-all ${
                    activeTab === key
                      ? 'bg-white text-primary shadow-subtle'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  <Icon name={tab?.icon} size={16} />
                  <span>{tab?.title}</span>
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="bg-white rounded-xl border border-border p-8 min-h-[400px]">
              <div className="flex items-center space-x-3 mb-6">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  activeTab === 'challenge' ? 'bg-warning/10 text-warning' :
                  activeTab === 'solution'? 'bg-success/10 text-success' : 'bg-secondary/10 text-secondary'
                }`}>
                  <Icon name={caseStudy?.tabs?.[activeTab]?.icon} size={20} />
                </div>
                <h3 className="text-2xl font-bold text-text-primary">
                  {caseStudy?.tabs?.[activeTab]?.title}
                </h3>
              </div>
              
              <div className="prose prose-gray max-w-none">
                {caseStudy?.tabs?.[activeTab]?.content?.split('\n\n')?.map((paragraph, index) => (
                  <div key={index} className="mb-4">
                    {paragraph?.includes('•') ? (
                      <ul className="space-y-2">
                        {paragraph?.split('\n')?.filter(line => line?.includes('•'))?.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-start space-x-2">
                            <Icon name="Check" size={16} className="text-success mt-0.5 flex-shrink-0" />
                            <span className="text-text-secondary">{item?.replace('•', '')?.trim()}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-text-secondary leading-relaxed">{paragraph}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="default" iconName="Download" iconPosition="left" className="flex-1">
                Download Full Case Study
              </Button>
              <Button variant="outline" iconName="MessageCircle" iconPosition="left" className="flex-1">
                Speak with Sarah
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCaseStudy;