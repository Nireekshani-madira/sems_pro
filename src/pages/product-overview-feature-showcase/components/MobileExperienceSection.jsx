import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const MobileExperienceSection = () => {
  const [activeFeature, setActiveFeature] = useState(0);

  const mobileFeatures = [
    {
      title: 'Employee Self-Service',
      description: 'Complete HR tasks on-the-go with our intuitive mobile interface',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=300&h=600&fit=crop',
      features: [
        'Submit leave requests instantly',
        'Update personal information',
        'Access pay stubs and tax documents',
        'View company directory'
      ]
    },
    {
      title: 'Manager Dashboard',
      description: 'Approve requests and monitor team performance from anywhere',
      image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=300&h=600&fit=crop',
      features: [
        'Approve/reject requests with one tap',
        'View team schedules and availability',
        'Access performance metrics',
        'Send team announcements'
      ]
    },
    {
      title: 'Real-time Notifications',
      description: 'Stay informed with intelligent push notifications',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=300&h=600&fit=crop',
      features: [
        'Smart notification filtering',
        'Urgent request alerts',
        'Deadline reminders',
        'Team update notifications'
      ]
    }
  ];

  const appStats = [
    { label: 'App Store Rating', value: '4.8/5', icon: 'Star' },
    { label: 'Download Size', value: '12MB', icon: 'Download' },
    { label: 'Offline Capability', value: '90%', icon: 'Wifi' },
    { label: 'Load Time', value: '<2s', icon: 'Zap' }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary rounded-full px-4 py-2 mb-4">
            <Icon name="Smartphone" size={16} />
            <span className="text-sm font-medium">Mobile Experience</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
            HR Management in Your Pocket
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Native mobile apps for iOS and Android that bring the full power of SEMS Pro 
            to your employees and managers wherever they are.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Mobile Mockups */}
          <div className="relative">
            <div className="flex justify-center space-x-4">
              {/* Phone Mockup */}
              <div className="relative">
                <div className="w-64 h-[520px] bg-gray-900 rounded-[3rem] p-2 shadow-brand-lg">
                  <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden relative">
                    {/* Status Bar */}
                    <div className="h-8 bg-gray-50 flex items-center justify-between px-6 text-xs text-gray-600">
                      <span>9:41</span>
                      <div className="flex items-center space-x-1">
                        <Icon name="Wifi" size={12} />
                        <Icon name="Battery" size={12} />
                      </div>
                    </div>
                    
                    {/* App Content */}
                    <div className="p-4 h-full">
                      <Image
                        src={mobileFeatures?.[activeFeature]?.image}
                        alt={mobileFeatures?.[activeFeature]?.title}
                        className="w-full h-full object-cover rounded-2xl"
                      />
                    </div>
                  </div>
                </div>
                
                {/* Floating App Icons */}
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-brand">
                  <Icon name="Users" size={24} color="white" />
                </div>
                <div className="absolute -bottom-4 -left-4 w-10 h-10 bg-secondary rounded-xl flex items-center justify-center shadow-brand">
                  <Icon name="Bell" size={16} color="white" />
                </div>
              </div>
            </div>

            {/* Feature Navigation Dots */}
            <div className="flex justify-center space-x-2 mt-8">
              {mobileFeatures?.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveFeature(index)}
                  className={`w-3 h-3 rounded-full transition-brand ${
                    activeFeature === index ? 'bg-primary' : 'bg-border'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right - Feature Details */}
          <div>
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-text-primary mb-4">
                {mobileFeatures?.[activeFeature]?.title}
              </h3>
              <p className="text-text-secondary mb-6 leading-relaxed">
                {mobileFeatures?.[activeFeature]?.description}
              </p>

              {/* Feature List */}
              <div className="space-y-4">
                {mobileFeatures?.[activeFeature]?.features?.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-success/10 rounded-full flex items-center justify-center">
                      <Icon name="Check" size={14} className="text-success" />
                    </div>
                    <span className="text-text-secondary">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* App Stats */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {appStats?.map((stat, index) => (
                <div key={index} className="bg-white rounded-lg p-4 shadow-brand">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Icon name={stat?.icon} size={16} className="text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold text-text-primary">{stat?.value}</div>
                      <div className="text-sm text-text-secondary">{stat?.label}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Download Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex items-center justify-center space-x-3 bg-black text-white px-6 py-3 rounded-lg hover:bg-black/90 transition-brand">
                <Icon name="Smartphone" size={20} />
                <div className="text-left">
                  <div className="text-xs">Download on the</div>
                  <div className="font-semibold">App Store</div>
                </div>
              </button>
              <button className="flex items-center justify-center space-x-3 bg-black text-white px-6 py-3 rounded-lg hover:bg-black/90 transition-brand">
                <Icon name="Play" size={20} />
                <div className="text-left">
                  <div className="text-xs">Get it on</div>
                  <div className="font-semibold">Google Play</div>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Features Grid */}
        <div className="mt-20">
          <h3 className="text-2xl font-bold text-text-primary text-center mb-12">
            Why Choose SEMS Pro Mobile?
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Icon name="Zap" size={32} className="text-primary" />
              </div>
              <h4 className="font-semibold text-text-primary mb-2">Lightning Fast</h4>
              <p className="text-text-secondary">
                Optimized performance with sub-2-second load times and smooth animations.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Icon name="Shield" size={32} className="text-secondary" />
              </div>
              <h4 className="font-semibold text-text-primary mb-2">Bank-Level Security</h4>
              <p className="text-text-secondary">
                End-to-end encryption and biometric authentication keep your data safe.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Icon name="Wifi" size={32} className="text-accent" />
              </div>
              <h4 className="font-semibold text-text-primary mb-2">Offline Ready</h4>
              <p className="text-text-secondary">
                Access essential features even without internet connection.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MobileExperienceSection;