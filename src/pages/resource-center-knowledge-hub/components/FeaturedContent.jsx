import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const FeaturedContent = () => {
  const featuredResources = [
    {
      id: 1,
      type: "Guide",
      title: "Complete HR Digital Transformation Roadmap 2024",
      description: "A comprehensive 50-page guide covering every aspect of modernizing your HR operations, from initial assessment to full implementation.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop",
      readTime: "25 min read",
      downloads: 2847,
      category: "Implementation",
      isNew: true,
      tags: ["Digital Transformation", "Strategy", "Implementation"]
    },
    {
      id: 2,
      type: "Video",
      title: "Weekly Workforce Trends: Remote Work Evolution",
      description: "Latest insights on hybrid work models, employee expectations, and the future of workplace flexibility in 2024.",
      image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?w=400&h=250&fit=crop",
      duration: "18 min",
      views: 5234,
      category: "Best Practices",
      isNew: true,
      tags: ["Remote Work", "Trends", "Future of Work"]
    },
    {
      id: 3,
      type: "Tool",
      title: "HR ROI Calculator & Cost Analysis Tool",
      description: "Interactive calculator to measure the financial impact of HR technology investments and process improvements.",
      image: "https://images.pixabay.com/photo/2016/11/27/21/42/stock-1863880_1280.jpg?w=400&h=250&fit=crop",
      completions: 1456,
      category: "ROI Tools",
      isInteractive: true,
      tags: ["ROI", "Calculator", "Cost Analysis"]
    }
  ];

  const getResourceIcon = (type) => {
    switch (type) {
      case 'Guide': return 'BookOpen';
      case 'Video': return 'Play';
      case 'Tool': return 'Calculator';
      default: return 'FileText';
    }
  };

  const getResourceMeta = (resource) => {
    if (resource?.readTime) return resource?.readTime;
    if (resource?.duration) return resource?.duration;
    if (resource?.completions) return `${resource?.completions} completions`;
    return '';
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-text-primary mb-4">Featured Resources</h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Our most popular and recently updated content to help you stay ahead in HR management
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {featuredResources?.map((resource) => (
            <div key={resource?.id} className="bg-white rounded-xl border border-border shadow-brand hover:shadow-brand-lg transition-all duration-300 overflow-hidden group">
              <div className="relative overflow-hidden">
                <Image
                  src={resource?.image}
                  alt={resource?.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4 flex items-center space-x-2">
                  <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-text-primary flex items-center space-x-1">
                    <Icon name={getResourceIcon(resource?.type)} size={14} />
                    <span>{resource?.type}</span>
                  </span>
                  {resource?.isNew && (
                    <span className="bg-accent text-white px-2 py-1 rounded-full text-xs font-medium">
                      NEW
                    </span>
                  )}
                </div>
                {resource?.isInteractive && (
                  <div className="absolute top-4 right-4">
                    <div className="bg-secondary text-white p-2 rounded-full">
                      <Icon name="MousePointer" size={16} />
                    </div>
                  </div>
                )}
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-secondary bg-secondary/10 px-2 py-1 rounded">
                    {resource?.category}
                  </span>
                  <span className="text-sm text-text-tertiary">
                    {getResourceMeta(resource)}
                  </span>
                </div>
                
                <h3 className="text-xl font-semibold text-text-primary mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                  {resource?.title}
                </h3>
                
                <p className="text-text-secondary mb-4 line-clamp-3">
                  {resource?.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {resource?.tags?.map((tag, index) => (
                    <span key={index} className="text-xs bg-muted text-text-tertiary px-2 py-1 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-text-tertiary">
                    {resource?.downloads && (
                      <span className="flex items-center space-x-1">
                        <Icon name="Download" size={14} />
                        <span>{resource?.downloads}</span>
                      </span>
                    )}
                    {resource?.views && (
                      <span className="flex items-center space-x-1">
                        <Icon name="Eye" size={14} />
                        <span>{resource?.views}</span>
                      </span>
                    )}
                  </div>
                  
                  <Button variant="outline" size="sm">
                    {resource?.type === 'Tool' ? 'Use Tool' : resource?.type === 'Video' ? 'Watch' : 'Download'}
                    <Icon name="ArrowRight" size={14} className="ml-1" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedContent;