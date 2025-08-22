import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import QualificationForm from './components/QualificationForm';
import DemoExpectations from './components/DemoExpectations';
import SalesTeam from './components/SalesTeam';
import CustomerTestimonials from './components/CustomerTestimonials';
import AlternativeOptions from './components/AlternativeOptions';
import SuccessMessage from './components/SuccessMessage';

const DemoRequestQualification = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  const handleFormSubmit = (formData) => {
    setSubmittedData(formData);
    setIsSubmitted(true);
    // Scroll to top to show success message
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setSubmittedData(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background">
        <Helmet>
          <title>Demo Scheduled - SEMS Pro | HR Intelligence Platform</title>
          <meta name="description" content="Your SEMS Pro demo has been successfully scheduled. Get ready to see how our HR intelligence platform can transform your workforce management." />
        </Helmet>

        <Header />
        
        <main className="pt-16">
          <div className="container mx-auto px-6 py-16">
            <SuccessMessage formData={submittedData} onReset={handleReset} />
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Request Demo - SEMS Pro | HR Intelligence Platform</title>
        <meta name="description" content="Schedule a personalized demo of SEMS Pro and discover how our HR intelligence platform can transform your workforce management. Get expert guidance tailored to your needs." />
        <meta name="keywords" content="HR demo, SEMS Pro demo, HR software demonstration, workforce management demo, HR platform trial" />
      </Helmet>
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-16">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full mb-6">
                <Icon name="Calendar" size={32} color="white" strokeWidth={2} />
              </div>
              
              <h1 className="text-4xl lg:text-5xl font-bold text-text-primary mb-6">
                See SEMS Pro in Action
              </h1>
              
              <p className="text-xl text-text-secondary mb-8 max-w-3xl mx-auto">
                Get a personalized demonstration tailored to your company's specific HR challenges and requirements. 
                Our experts will show you exactly how SEMS Pro can transform your workforce management.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-text-secondary">
                <div className="flex items-center space-x-2">
                  <Icon name="Clock" size={16} color="var(--color-secondary)" />
                  <span>30-minute focused demo</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Shield" size={16} color="var(--color-secondary)" />
                  <span>No pressure consultation</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Zap" size={16} color="var(--color-secondary)" />
                  <span>Instant calendar booking</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Left Column - Form */}
              <div className="lg:col-span-2">
                <QualificationForm onSubmit={handleFormSubmit} />
              </div>

              {/* Right Column - Expectations */}
              <div className="space-y-8">
                <DemoExpectations />
                
                {/* Quick Stats */}
                <div className="bg-white rounded-xl shadow-brand border border-border p-6">
                  <h3 className="text-lg font-bold text-text-primary mb-4 text-center">Why Companies Choose SEMS Pro</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-text-secondary">Implementation Time</span>
                      <span className="font-semibold text-primary">2-4 weeks</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-text-secondary">Customer Satisfaction</span>
                      <span className="font-semibold text-success">98%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-text-secondary">ROI Achievement</span>
                      <span className="font-semibold text-accent">6 months</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-text-secondary">Integrations Available</span>
                      <span className="font-semibold text-secondary">50+</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sales Team Section */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-6">
            <SalesTeam />
          </div>
        </section>

        {/* Customer Testimonials */}
        <section className="py-16">
          <div className="container mx-auto px-6">
            <CustomerTestimonials />
          </div>
        </section>

        {/* Alternative Options */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-6">
            <AlternativeOptions />
          </div>
        </section>

        {/* Security & Trust */}
        <section className="py-16">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-xl p-8 border border-primary/10">
                <div className="text-center mb-8">
                  <Icon name="Shield" size={32} color="var(--color-primary)" className="mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-text-primary mb-2">Enterprise-Grade Security</h3>
                  <p className="text-text-secondary">
                    Your data security is our top priority. SEMS Pro meets the highest industry standards.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-white rounded-lg shadow-subtle flex items-center justify-center mx-auto mb-3">
                      <Icon name="Lock" size={24} color="var(--color-primary)" />
                    </div>
                    <h4 className="font-semibold text-text-primary mb-1">SOC 2 Compliant</h4>
                    <p className="text-xs text-text-secondary">Audited security controls</p>
                  </div>

                  <div className="text-center">
                    <div className="w-16 h-16 bg-white rounded-lg shadow-subtle flex items-center justify-center mx-auto mb-3">
                      <Icon name="Database" size={24} color="var(--color-primary)" />
                    </div>
                    <h4 className="font-semibold text-text-primary mb-1">Data Encryption</h4>
                    <p className="text-xs text-text-secondary">256-bit AES encryption</p>
                  </div>

                  <div className="text-center">
                    <div className="w-16 h-16 bg-white rounded-lg shadow-subtle flex items-center justify-center mx-auto mb-3">
                      <Icon name="Globe" size={24} color="var(--color-primary)" />
                    </div>
                    <h4 className="font-semibold text-text-primary mb-1">GDPR Ready</h4>
                    <p className="text-xs text-text-secondary">Privacy by design</p>
                  </div>

                  <div className="text-center">
                    <div className="w-16 h-16 bg-white rounded-lg shadow-subtle flex items-center justify-center mx-auto mb-3">
                      <Icon name="Activity" size={24} color="var(--color-primary)" />
                    </div>
                    <h4 className="font-semibold text-text-primary mb-1">99.9% Uptime</h4>
                    <p className="text-xs text-text-secondary">Reliable infrastructure</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      {/* Footer */}
      <footer className="bg-primary text-white py-12">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-secondary to-accent rounded-lg flex items-center justify-center">
                <Icon name="Users" size={20} color="white" strokeWidth={2.5} />
              </div>
              <span className="text-2xl font-bold">SEMS Pro</span>
            </div>
            <p className="text-primary-foreground/80 mb-6">
              Transforming HR from administrative burden to strategic advantage
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
              <span>© {new Date()?.getFullYear()} SEMS Pro. All rights reserved.</span>
              <span>•</span>
              <span>Privacy Policy</span>
              <span>•</span>
              <span>Terms of Service</span>
              <span>•</span>
              <span>Security</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default DemoRequestQualification;