import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const InteractiveTools = () => {
  const [activeToolIndex, setActiveToolIndex] = useState(0);

  const tools = [
    {
      id: 1,
      name: "HR Maturity Assessment",
      description: "Evaluate your current HR processes and get personalized recommendations for improvement",
      icon: "Target",
      completionTime: "5 minutes",
      completions: 3247,
      features: ["25 Assessment Questions", "Instant Results", "Improvement Roadmap", "Benchmarking Data"],
      color: "bg-blue-500"
    },
    {
      id: 2,
      name: "ROI Calculator",
      description: "Calculate the return on investment for HR technology and process improvements",
      icon: "Calculator",
      completionTime: "3 minutes",
      completions: 2156,
      features: ["Cost Analysis", "Savings Projection", "Payback Period", "Custom Reports"],
      color: "bg-green-500"
    },
    {
      id: 3,
      name: "Implementation Readiness Checker",
      description: "Assess your organization\'s readiness for HR system implementation",
      icon: "CheckCircle",
      completionTime: "7 minutes",
      completions: 1834,
      features: ["Readiness Score", "Risk Assessment", "Timeline Estimation", "Resource Planning"],
      color: "bg-purple-500"
    },
    {
      id: 4,
      name: "Compliance Audit Checklist",
      description: "Comprehensive checklist to ensure your HR practices meet current regulations",
      icon: "Shield",
      completionTime: "10 minutes",
      completions: 1567,
      features: ["Regulatory Updates", "Risk Identification", "Action Items", "Documentation Guide"],
      color: "bg-orange-500"
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-muted/30 to-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-text-primary mb-4">Interactive HR Tools</h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Get instant insights with our collection of interactive assessment tools and calculators
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Tool Navigation */}
          <div className="space-y-4">
            {tools?.map((tool, index) => (
              <div
                key={tool?.id}
                className={`p-6 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                  activeToolIndex === index
                    ? 'border-primary bg-primary/5 shadow-brand'
                    : 'border-border bg-white hover:border-primary/30 hover:shadow-subtle'
                }`}
                onClick={() => setActiveToolIndex(index)}
              >
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-lg ${tool?.color} text-white flex-shrink-0`}>
                    <Icon name={tool?.icon} size={24} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className={`text-lg font-semibold mb-2 ${
                      activeToolIndex === index ? 'text-primary' : 'text-text-primary'
                    }`}>
                      {tool?.name}
                    </h3>
                    
                    <p className="text-text-secondary mb-3">
                      {tool?.description}
                    </p>
                    
                    <div className="flex items-center space-x-4 text-sm text-text-tertiary">
                      <span className="flex items-center space-x-1">
                        <Icon name="Clock" size={14} />
                        <span>{tool?.completionTime}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Icon name="Users" size={14} />
                        <span>{tool?.completions} completed</span>
                      </span>
                    </div>
                  </div>
                  
                  <div className={`transition-transform duration-300 ${
                    activeToolIndex === index ? 'rotate-90' : ''
                  }`}>
                    <Icon name="ChevronRight" size={20} className="text-text-tertiary" />
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Active Tool Details */}
          <div className="bg-white rounded-xl border border-border shadow-brand-lg p-8">
            <div className="text-center mb-6">
              <div className={`inline-flex p-4 rounded-full ${tools?.[activeToolIndex]?.color} text-white mb-4`}>
                <Icon name={tools?.[activeToolIndex]?.icon} size={32} />
              </div>
              
              <h3 className="text-2xl font-bold text-text-primary mb-2">
                {tools?.[activeToolIndex]?.name}
              </h3>
              
              <p className="text-text-secondary">
                {tools?.[activeToolIndex]?.description}
              </p>
            </div>
            
            <div className="space-y-3 mb-6">
              <h4 className="font-semibold text-text-primary">What's included:</h4>
              {tools?.[activeToolIndex]?.features?.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <Icon name="Check" size={16} className="text-success flex-shrink-0" />
                  <span className="text-text-secondary">{feature}</span>
                </div>
              ))}
            </div>
            
            <div className="bg-muted/50 rounded-lg p-4 mb-6">
              <div className="flex items-center justify-between text-sm">
                <span className="text-text-secondary">Estimated time:</span>
                <span className="font-medium text-text-primary">{tools?.[activeToolIndex]?.completionTime}</span>
              </div>
              <div className="flex items-center justify-between text-sm mt-2">
                <span className="text-text-secondary">Completed by:</span>
                <span className="font-medium text-text-primary">{tools?.[activeToolIndex]?.completions} users</span>
              </div>
            </div>
            
            <Button variant="default" fullWidth size="lg">
              Start Assessment
              <Icon name="ArrowRight" size={16} className="ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveTools;