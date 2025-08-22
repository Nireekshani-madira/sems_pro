import React from 'react';
import Icon from '../../../components/AppIcon';

const DemoExpectations = () => {
  const expectations = [
    {
      icon: 'Clock',
      title: '30-Minute Demo',
      description: 'Focused presentation tailored to your specific needs and use cases'
    },
    {
      icon: 'Users',
      title: 'Expert Guide',
      description: 'Led by our product specialists who understand your industry challenges'
    },
    {
      icon: 'Zap',
      title: 'Live System',
      description: 'See SEMS Pro in action with real data scenarios relevant to your business'
    },
    {
      icon: 'MessageSquare',
      title: 'Q&A Session',
      description: 'Get answers to your specific questions about features and implementation'
    },
    {
      icon: 'FileText',
      title: 'Custom Proposal',
      description: 'Receive a tailored proposal with pricing and implementation timeline'
    },
    {
      icon: 'Shield',
      title: 'No Pressure',
      description: 'Educational consultation with no high-pressure sales tactics'
    }
  ];

  return (
    <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-xl p-8 border border-primary/10">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full mb-4">
          <Icon name="Play" size={24} color="white" />
        </div>
        <h3 className="text-2xl font-bold text-text-primary mb-2">What to Expect</h3>
        <p className="text-text-secondary">
          Your personalized demo experience designed to showcase how SEMS Pro can transform your HR operations
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {expectations?.map((item, index) => (
          <div key={index} className="flex items-start space-x-4">
            <div className="flex-shrink-0 w-10 h-10 bg-white rounded-lg shadow-subtle flex items-center justify-center">
              <Icon name={item?.icon} size={20} color="var(--color-primary)" />
            </div>
            <div>
              <h4 className="font-semibold text-text-primary mb-1">{item?.title}</h4>
              <p className="text-sm text-text-secondary">{item?.description}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 p-6 bg-white/50 rounded-lg border border-white/20">
        <div className="flex items-start space-x-3">
          <Icon name="Info" size={20} color="var(--color-secondary)" className="mt-0.5 flex-shrink-0" />
          <div>
            <h4 className="font-semibold text-text-primary mb-2">Preparation Required</h4>
            <p className="text-sm text-text-secondary">
              <strong>None!</strong> Just bring your questions and current challenges. We'll handle the rest and show you exactly how SEMS Pro can address your specific needs.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DemoExpectations;