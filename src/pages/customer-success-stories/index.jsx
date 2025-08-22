import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import FilterSection from './components/FilterSection';
import FeaturedCaseStudy from './components/FeaturedCaseStudy';
import VideoTestimonials from './components/VideoTestimonials';
import SuccessStoriesGrid from './components/SuccessStoriesGrid';
import MetricsDashboard from './components/MetricsDashboard';
import ReferenceRequestForm from './components/ReferenceRequestForm';

const CustomerSuccessStories = () => {
  const [activeFilters, setActiveFilters] = useState({
    'company-size': [],
    'industry': [],
    'use-case': []
  });
  const [isLoading, setIsLoading] = useState(false);
  const [filteredStories, setFilteredStories] = useState([]);

  // Mock success stories data
  const allStories = [
    {
      id: 1,
      company: "TechFlow Solutions",
      industry: "Technology",
      size: "150 employees",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop&crop=center",
      summary: "Transformed HR operations with 75% time savings and 40-point satisfaction improvement through automated workflows and real-time analytics.",
      keyMetrics: [
        { label: "Time Saved", value: "75%", color: "text-success" },
        { label: "Satisfaction", value: "+40pts", color: "text-accent" }
      ],
      tags: ["Process Automation", "Analytics", "Employee Experience"],
      featured: true,
      hasVideo: true,
      companySize: "mid-size",
      industryTag: "technology",
      useCase: "automation"
    },
    {
      id: 2,
      company: "HealthFirst Medical",
      industry: "Healthcare",
      size: "220 employees",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=400&fit=crop&crop=center",
      summary: "Streamlined shift management and compliance tracking, reducing scheduling conflicts by 80% and improving staff satisfaction significantly.",
      keyMetrics: [
        { label: "Scheduling Efficiency", value: "80%", color: "text-secondary" },
        { label: "Compliance Score", value: "98%", color: "text-success" }
      ],
      tags: ["Shift Management", "Compliance", "Healthcare"],
      featured: false,
      hasVideo: true,
      companySize: "enterprise",
      industryTag: "healthcare",
      useCase: "compliance"
    },
    {
      id: 3,
      company: "GreenEnergy Corp",
      industry: "Renewable Energy",
      size: "340 employees",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop&crop=center",
      summary: "Achieved complete workforce visibility with real-time analytics, improving decision-making speed by 60% and retention rates by 25%.",
      keyMetrics: [
        { label: "Decision Speed", value: "60%", color: "text-primary" },
        { label: "Retention", value: "+25%", color: "text-success" }
      ],
      tags: ["Analytics", "Retention", "Remote Work"],
      featured: false,
      hasVideo: false,
      companySize: "enterprise",
      industryTag: "manufacturing",
      useCase: "analytics"
    },
    {
      id: 4,
      company: "RetailMax Inc",
      industry: "Retail",
      size: "85 employees",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop&crop=center",
      summary: "Revolutionized employee onboarding process, reducing time-to-productivity by 50% and improving new hire satisfaction scores.",
      keyMetrics: [
        { label: "Onboarding Speed", value: "50%", color: "text-accent" },
        { label: "New Hire NPS", value: "+35pts", color: "text-success" }
      ],
      tags: ["Onboarding", "Training", "Retail Operations"],
      featured: false,
      hasVideo: false,
      companySize: "mid-size",
      industryTag: "retail",
      useCase: "onboarding"
    },
    {
      id: 5,
      company: "FinanceFirst Bank",
      industry: "Financial Services",
      size: "450 employees",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop&crop=center",
      summary: "Enhanced compliance management and risk assessment, achieving 99% audit success rate and reducing compliance costs by 40%.",
      keyMetrics: [
        { label: "Audit Success", value: "99%", color: "text-success" },
        { label: "Cost Reduction", value: "40%", color: "text-primary" }
      ],
      tags: ["Compliance", "Risk Management", "Financial Services"],
      featured: false,
      hasVideo: true,
      companySize: "enterprise",
      industryTag: "finance",
      useCase: "compliance"
    },
    {
      id: 6,
      company: "StartupHub Co",
      industry: "Technology",
      size: "35 employees",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop&crop=center",
      summary: "Scaled HR operations efficiently during rapid growth, maintaining high employee satisfaction while doubling team size in 12 months.",
      keyMetrics: [
        { label: "Growth Rate", value: "2x", color: "text-accent" },
        { label: "Satisfaction", value: "92%", color: "text-success" }
      ],
      tags: ["Scaling", "Startup", "Growth Management"],
      featured: false,
      hasVideo: false,
      companySize: "startup",
      industryTag: "technology",
      useCase: "automation"
    },
    {
      id: 7,
      company: "MedDevice Solutions",
      industry: "Healthcare",
      size: "180 employees",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&h=400&fit=crop&crop=center",
      summary: "Improved performance tracking and employee development programs, resulting in 30% faster promotion cycles and higher engagement.",
      keyMetrics: [
        { label: "Promotion Speed", value: "30%", color: "text-secondary" },
        { label: "Engagement", value: "+28pts", color: "text-success" }
      ],
      tags: ["Performance Management", "Development", "Medical Device"],
      featured: false,
      hasVideo: false,
      companySize: "mid-size",
      industryTag: "healthcare",
      useCase: "performance"
    },
    {
      id: 8,
      company: "ManufacturePro Ltd",
      industry: "Manufacturing",
      size: "520 employees",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop&crop=center",
      summary: "Optimized shift scheduling and safety compliance, reducing workplace incidents by 45% and improving operational efficiency.",
      keyMetrics: [
        { label: "Safety Improvement", value: "45%", color: "text-success" },
        { label: "Efficiency", value: "+32%", color: "text-primary" }
      ],
      tags: ["Safety", "Shift Management", "Manufacturing"],
      featured: false,
      hasVideo: true,
      companySize: "enterprise",
      industryTag: "manufacturing",
      useCase: "compliance"
    },
    {
      id: 9,
      company: "EduTech Academy",
      industry: "Education",
      size: "95 employees",
      image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&h=400&fit=crop&crop=center",
      summary: "Streamlined faculty management and student services coordination, improving response times by 65% and satisfaction scores.",
      keyMetrics: [
        { label: "Response Time", value: "65%", color: "text-accent" },
        { label: "Faculty NPS", value: "+42pts", color: "text-success" }
      ],
      tags: ["Education", "Faculty Management", "Student Services"],
      featured: false,
      hasVideo: false,
      companySize: "mid-size",
      industryTag: "education",
      useCase: "automation"
    }
  ];

  // Filter stories based on active filters
  useEffect(() => {
    const hasActiveFilters = Object.values(activeFilters)?.some(filters => filters?.length > 0);
    
    if (!hasActiveFilters) {
      setFilteredStories(allStories);
      return;
    }

    const filtered = allStories?.filter(story => {
      const companySizeMatch = activeFilters?.['company-size']?.length === 0 || 
        activeFilters?.['company-size']?.includes(story?.companySize);
      
      const industryMatch = activeFilters?.['industry']?.length === 0 || 
        activeFilters?.['industry']?.includes(story?.industryTag);
      
      const useCaseMatch = activeFilters?.['use-case']?.length === 0 || 
        activeFilters?.['use-case']?.includes(story?.useCase);

      return companySizeMatch && industryMatch && useCaseMatch;
    });

    setFilteredStories(filtered);
  }, [activeFilters]);

  // Initialize with all stories
  useEffect(() => {
    setFilteredStories(allStories);
  }, []);

  const handleFilterChange = (categoryId, value, checked) => {
    setIsLoading(true);
    
    // Simulate loading delay
    setTimeout(() => {
      setActiveFilters(prev => ({
        ...prev,
        [categoryId]: checked 
          ? [...prev?.[categoryId], value]
          : prev?.[categoryId]?.filter(item => item !== value)
      }));
      setIsLoading(false);
    }, 500);
  };

  const handleClearFilters = () => {
    setIsLoading(true);
    setTimeout(() => {
      setActiveFilters({
        'company-size': [],
        'industry': [],
        'use-case': []
      });
      setIsLoading(false);
    }, 300);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        
        <FilterSection 
          activeFilters={activeFilters}
          onFilterChange={handleFilterChange}
          onClearFilters={handleClearFilters}
        />
        
        <FeaturedCaseStudy />
        
        <VideoTestimonials />
        
        <SuccessStoriesGrid 
          stories={filteredStories}
          isLoading={isLoading}
        />
        
        <MetricsDashboard />
        
        <ReferenceRequestForm />
      </main>
      {/* Footer */}
      <footer className="bg-primary text-white py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Ready to Create Your Success Story?</h3>
            <p className="text-white/90 mb-8 max-w-2xl mx-auto">
              Join hundreds of organizations that have transformed their HR operations with SEMS Pro. 
              Start your journey to measurable results today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Schedule Demo
              </button>
              <button className="border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors">
                Start Free Trial
              </button>
            </div>
            <p className="text-white/70 text-sm mt-8">
              © {new Date()?.getFullYear()} SEMS Pro. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CustomerSuccessStories;