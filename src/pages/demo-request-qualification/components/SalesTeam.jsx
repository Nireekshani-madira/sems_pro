import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const SalesTeam = () => {
  const teamMembers = [
    {
      id: 1,
      name: 'Sarah Chen',
      role: 'Senior Solutions Consultant',
      specialization: 'Enterprise HR Transformation',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face',
      credentials: ['Certified HR Professional', '8+ Years Experience', 'Enterprise Specialist'],
      expertise: ['Large-scale implementations', 'Change management', 'ROI optimization']
    },
    {
      id: 2,
      name: 'Michael Rodriguez',
      role: 'Technical Solutions Architect',
      specialization: 'Integration & Implementation',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
      credentials: ['Technical Architect', '10+ Years Experience', 'Integration Expert'],
      expertise: ['API integrations', 'Data migration', 'Security compliance']
    },
    {
      id: 3,
      name: 'Emily Johnson',
      role: 'SMB Solutions Specialist',
      specialization: 'Small & Medium Business',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
      credentials: ['SMB Specialist', '6+ Years Experience', 'Quick Implementation'],
      expertise: ['Rapid deployment', 'Cost optimization', 'Training & adoption']
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow-brand-lg border border-border p-8">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-text-primary mb-2">Meet Your Demo Team</h3>
        <p className="text-text-secondary">
          Our experienced consultants will guide you through a personalized demonstration
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {teamMembers?.map((member) => (
          <div key={member?.id} className="text-center">
            <div className="relative mb-4">
              <div className="w-24 h-24 mx-auto rounded-full overflow-hidden shadow-brand">
                <Image
                  src={member?.image}
                  alt={member?.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-br from-success to-green-600 rounded-full flex items-center justify-center shadow-subtle">
                <Icon name="Check" size={16} color="white" strokeWidth={3} />
              </div>
            </div>

            <h4 className="text-lg font-bold text-text-primary mb-1">{member?.name}</h4>
            <p className="text-sm font-medium text-secondary mb-1">{member?.role}</p>
            <p className="text-xs text-text-secondary mb-4">{member?.specialization}</p>

            <div className="space-y-3">
              <div>
                <h5 className="text-xs font-semibold text-text-primary mb-2 uppercase tracking-wide">Credentials</h5>
                <div className="space-y-1">
                  {member?.credentials?.map((credential, index) => (
                    <div key={index} className="flex items-center justify-center space-x-2">
                      <Icon name="Award" size={12} color="var(--color-accent)" />
                      <span className="text-xs text-text-secondary">{credential}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h5 className="text-xs font-semibold text-text-primary mb-2 uppercase tracking-wide">Expertise</h5>
                <div className="flex flex-wrap justify-center gap-1">
                  {member?.expertise?.map((skill, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-muted text-xs text-text-secondary rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 p-6 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-lg border border-primary/10">
        <div className="flex items-start space-x-3">
          <Icon name="Heart" size={20} color="var(--color-primary)" className="mt-0.5 flex-shrink-0" />
          <div>
            <h4 className="font-semibold text-text-primary mb-2">Our Commitment</h4>
            <p className="text-sm text-text-secondary">
              We believe in consultative selling, not high-pressure tactics. Our team is here to educate, 
              answer your questions, and help you make the best decision for your organization—even if 
              that means SEMS Pro isn't the right fit.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesTeam;