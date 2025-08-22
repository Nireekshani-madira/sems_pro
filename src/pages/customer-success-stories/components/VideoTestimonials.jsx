import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const VideoTestimonials = () => {
  const [activeVideo, setActiveVideo] = useState(0);

  const testimonials = [
    {
      id: 1,
      company: "InnovateTech",
      industry: "Software Development",
      size: "85 employees",
      thumbnail: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=400&fit=crop&crop=center",
      speaker: {
        name: "Michael Rodriguez",
        title: "HR Director",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face"
      },
      duration: "3:24",
      preview: "Reduced onboarding time by 60% and improved new hire satisfaction scores significantly.",
      keyPoints: ["60% faster onboarding", "95% employee satisfaction", "Automated compliance tracking"]
    },
    {
      id: 2,
      company: "HealthFirst Medical",
      industry: "Healthcare",
      size: "220 employees",
      thumbnail: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=400&fit=crop&crop=center",
      speaker: {
        name: "Dr. Amanda Foster",
        title: "Chief People Officer",
        avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=80&h=80&fit=crop&crop=face"
      },
      duration: "4:12",
      preview: "Streamlined shift management and improved staff scheduling efficiency by 80%.",
      keyPoints: ["80% scheduling efficiency", "Reduced overtime costs", "Better work-life balance"]
    },
    {
      id: 3,
      company: "GreenEnergy Corp",
      industry: "Renewable Energy",
      size: "340 employees",
      thumbnail: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop&crop=center",
      speaker: {
        name: "James Patterson",
        title: "VP of Operations",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face"
      },
      duration: "2:58",
      preview: "Achieved complete visibility into workforce analytics and improved decision-making.",
      keyPoints: ["Real-time analytics", "Data-driven decisions", "Improved retention rates"]
    }
  ];

  return (
    <section className="py-16 bg-muted">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-secondary/10 text-secondary rounded-full px-4 py-2 mb-4">
            <Icon name="Play" size={16} />
            <span className="text-sm font-medium">Video Testimonials</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            Hear From Our Customers
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Real stories from HR leaders who have transformed their organizations with SEMS Pro
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Video Player */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-brand overflow-hidden">
              <div className="relative aspect-video bg-gray-900">
                <Image 
                  src={testimonials?.[activeVideo]?.thumbnail}
                  alt={`${testimonials?.[activeVideo]?.company} testimonial`}
                  className="w-full h-full object-cover"
                />
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                  <button className="w-20 h-20 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-all hover:scale-110 shadow-brand-lg">
                    <Icon name="Play" size={32} className="text-primary ml-1" />
                  </button>
                </div>

                {/* Duration Badge */}
                <div className="absolute bottom-4 right-4 bg-black/70 text-white px-2 py-1 rounded text-sm">
                  {testimonials?.[activeVideo]?.duration}
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-start space-x-4 mb-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                    <Image 
                      src={testimonials?.[activeVideo]?.speaker?.avatar}
                      alt={testimonials?.[activeVideo]?.speaker?.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-text-primary">
                      {testimonials?.[activeVideo]?.speaker?.name}
                    </h3>
                    <p className="text-text-secondary text-sm">
                      {testimonials?.[activeVideo]?.speaker?.title} at {testimonials?.[activeVideo]?.company}
                    </p>
                    <p className="text-text-tertiary text-sm">
                      {testimonials?.[activeVideo]?.industry} • {testimonials?.[activeVideo]?.size}
                    </p>
                  </div>
                </div>

                <p className="text-text-secondary mb-4 italic">
                  "{testimonials?.[activeVideo]?.preview}"
                </p>

                <div className="flex flex-wrap gap-2">
                  {testimonials?.[activeVideo]?.keyPoints?.map((point, index) => (
                    <span 
                      key={index}
                      className="bg-success/10 text-success px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {point}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Video Playlist */}
          <div className="space-y-4">
            <h3 className="font-semibold text-text-primary mb-4">More Testimonials</h3>
            
            {testimonials?.map((testimonial, index) => (
              <button
                key={testimonial?.id}
                onClick={() => setActiveVideo(index)}
                className={`w-full text-left bg-white rounded-lg p-4 transition-all hover:shadow-subtle ${
                  activeVideo === index ? 'ring-2 ring-primary shadow-brand' : ''
                }`}
              >
                <div className="flex space-x-3">
                  <div className="relative flex-shrink-0">
                    <div className="w-16 h-12 rounded overflow-hidden">
                      <Image 
                        src={testimonial?.thumbnail}
                        alt={`${testimonial?.company} thumbnail`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-6 h-6 bg-white/90 rounded-full flex items-center justify-center">
                        <Icon name="Play" size={12} className="text-primary ml-0.5" />
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-text-primary text-sm mb-1 truncate">
                      {testimonial?.company}
                    </h4>
                    <p className="text-text-secondary text-xs mb-1">
                      {testimonial?.speaker?.name} • {testimonial?.duration}
                    </p>
                    <p className="text-text-tertiary text-xs line-clamp-2">
                      {testimonial?.preview}
                    </p>
                  </div>
                </div>
              </button>
            ))}

            <div className="bg-white rounded-lg p-4 border-2 border-dashed border-border">
              <div className="text-center">
                <Icon name="Video" size={24} className="text-text-tertiary mx-auto mb-2" />
                <p className="text-sm text-text-secondary mb-3">
                  Want to share your success story?
                </p>
                <Button variant="outline" size="sm" iconName="Camera" iconPosition="left">
                  Record Testimonial
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoTestimonials;