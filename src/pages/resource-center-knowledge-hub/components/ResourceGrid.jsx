import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ResourceGrid = ({ searchQuery, activeCategory }) => {
  const allResources = [
    {
      id: 1,
      type: "Guide",
      title: "Employee Onboarding Best Practices 2024",
      description: "Complete guide to creating exceptional onboarding experiences that boost retention and engagement from day one.",
      image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=300&h=200&fit=crop",
      category: "best-practices",
      readTime: "12 min read",
      downloads: 1847,
      rating: 4.8,
      tags: ["Onboarding", "Employee Experience", "Retention"],
      publishDate: "2024-01-15",
      isPopular: true
    },
    {
      id: 2,
      type: "Video",
      title: "Setting Up SEMS Pro: Complete Walkthrough",
      description: "Step-by-step video guide covering initial setup, configuration, and first-week implementation tasks.",
      image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?w=300&h=200&fit=crop",
      category: "implementation",
      duration: "22 min",
      views: 3456,
      rating: 4.9,
      tags: ["Setup", "Configuration", "Implementation"],
      publishDate: "2024-01-10",
      isNew: true
    },
    {
      id: 3,
      type: "Template",
      title: "Performance Review Templates Bundle",
      description: "Ready-to-use performance review templates for different roles and review cycles.",
      image: "https://images.pixabay.com/photo/2016/11/27/21/42/stock-1863880_1280.jpg?w=300&h=200&fit=crop",
      category: "templates",
      downloads: 2134,
      rating: 4.7,
      tags: ["Performance", "Reviews", "Templates"],
      publishDate: "2024-01-08"
    },
    {
      id: 4,
      type: "Compliance",
      title: "2024 Labor Law Updates Summary",
      description: "Comprehensive overview of recent labor law changes and their impact on HR practices.",
      image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=300&h=200&fit=crop",
      category: "compliance",
      readTime: "8 min read",
      downloads: 987,
      rating: 4.6,
      tags: ["Labor Law", "Compliance", "Legal Updates"],
      publishDate: "2024-01-05",
      isNew: true
    },
    {
      id: 5,
      type: "Tool",
      title: "Salary Benchmarking Calculator",
      description: "Interactive tool to benchmark salaries against industry standards and regional data.",
      image: "https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?w=300&h=200&fit=crop",
      category: "roi-tools",
      completions: 1567,
      rating: 4.8,
      tags: ["Salary", "Benchmarking", "Compensation"],
      publishDate: "2024-01-03",
      isInteractive: true
    },
    {
      id: 6,
      type: "Webinar",
      title: "Future of Remote Work: HR Strategies",
      description: "Expert panel discussion on managing remote teams and hybrid work environments effectively.",
      image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=300&h=200&fit=crop",
      category: "webinars",
      duration: "45 min",
      attendees: 2847,
      rating: 4.9,
      tags: ["Remote Work", "Strategy", "Future of Work"],
      publishDate: "2024-01-01",
      isPopular: true
    }
  ];

  const filteredResources = allResources?.filter(resource => {
    const matchesCategory = activeCategory === 'all' || resource?.category === activeCategory;
    const matchesSearch = !searchQuery || 
      resource?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
      resource?.description?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
      resource?.tags?.some(tag => tag?.toLowerCase()?.includes(searchQuery?.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  const getResourceIcon = (type) => {
    switch (type) {
      case 'Guide': return 'BookOpen';
      case 'Video': return 'Play';
      case 'Template': return 'FileText';
      case 'Compliance': return 'Shield';
      case 'Tool': return 'Calculator';
      case 'Webinar': return 'Video';
      default: return 'FileText';
    }
  };

  const getResourceMeta = (resource) => {
    if (resource?.readTime) return resource?.readTime;
    if (resource?.duration) return resource?.duration;
    if (resource?.completions) return `${resource?.completions} uses`;
    if (resource?.attendees) return `${resource?.attendees} attended`;
    return '';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-text-primary mb-2">
              {activeCategory === 'all' ? 'All Resources' : activeCategory?.split('-')?.map(word => 
                 word?.charAt(0)?.toUpperCase() + word?.slice(1)
               )?.join(' ')}
            </h2>
            <p className="text-text-secondary">
              {filteredResources?.length} resources found
              {searchQuery && ` for "${searchQuery}"`}
            </p>
          </div>
          
          <div className="flex items-center space-x-3">
            <select className="px-4 py-2 border border-border rounded-lg text-sm focus:ring-2 focus:ring-primary focus:border-primary">
              <option>Most Popular</option>
              <option>Newest First</option>
              <option>Highest Rated</option>
              <option>Most Downloaded</option>
            </select>
            
            <div className="flex items-center border border-border rounded-lg">
              <button className="p-2 text-text-secondary hover:text-primary hover:bg-muted transition-colors">
                <Icon name="Grid3X3" size={18} />
              </button>
              <button className="p-2 text-text-secondary hover:text-primary hover:bg-muted transition-colors">
                <Icon name="List" size={18} />
              </button>
            </div>
          </div>
        </div>
        
        {filteredResources?.length === 0 ? (
          <div className="text-center py-12">
            <div className="bg-muted/50 rounded-full p-6 w-24 h-24 mx-auto mb-4 flex items-center justify-center">
              <Icon name="Search" size={32} className="text-text-tertiary" />
            </div>
            <h3 className="text-xl font-semibold text-text-primary mb-2">No resources found</h3>
            <p className="text-text-secondary mb-4">
              Try adjusting your search terms or browse different categories
            </p>
            <Button variant="outline" onClick={() => window.location?.reload()}>
              Clear Filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResources?.map((resource) => (
              <div key={resource?.id} className="bg-white rounded-xl border border-border shadow-brand hover:shadow-brand-lg transition-all duration-300 overflow-hidden group">
                <div className="relative overflow-hidden">
                  <Image
                    src={resource?.image}
                    alt={resource?.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  
                  <div className="absolute top-3 left-3 flex items-center space-x-2">
                    <span className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-medium text-text-primary flex items-center space-x-1">
                      <Icon name={getResourceIcon(resource?.type)} size={12} />
                      <span>{resource?.type}</span>
                    </span>
                    
                    {resource?.isNew && (
                      <span className="bg-accent text-white px-2 py-1 rounded-full text-xs font-medium">
                        NEW
                      </span>
                    )}
                    
                    {resource?.isPopular && (
                      <span className="bg-success text-white px-2 py-1 rounded-full text-xs font-medium">
                        POPULAR
                      </span>
                    )}
                  </div>
                  
                  {resource?.isInteractive && (
                    <div className="absolute top-3 right-3">
                      <div className="bg-secondary text-white p-1.5 rounded-full">
                        <Icon name="MousePointer" size={14} />
                      </div>
                    </div>
                  )}
                  
                  <div className="absolute bottom-3 right-3">
                    <div className="bg-black/70 text-white px-2 py-1 rounded text-xs">
                      {getResourceMeta(resource)}
                    </div>
                  </div>
                </div>
                
                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center space-x-1">
                        {[...Array(5)]?.map((_, i) => (
                          <Icon
                            key={i}
                            name="Star"
                            size={12}
                            className={i < Math.floor(resource?.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}
                          />
                        ))}
                        <span className="text-xs text-text-tertiary ml-1">
                          {resource?.rating}
                        </span>
                      </div>
                    </div>
                    
                    <span className="text-xs text-text-tertiary">
                      {formatDate(resource?.publishDate)}
                    </span>
                  </div>
                  
                  <h3 className="text-lg font-semibold text-text-primary mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                    {resource?.title}
                  </h3>
                  
                  <p className="text-text-secondary text-sm mb-4 line-clamp-2">
                    {resource?.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-1 mb-4">
                    {resource?.tags?.slice(0, 3)?.map((tag, index) => (
                      <span key={index} className="text-xs bg-muted text-text-tertiary px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3 text-xs text-text-tertiary">
                      {resource?.downloads && (
                        <span className="flex items-center space-x-1">
                          <Icon name="Download" size={12} />
                          <span>{resource?.downloads}</span>
                        </span>
                      )}
                      {resource?.views && (
                        <span className="flex items-center space-x-1">
                          <Icon name="Eye" size={12} />
                          <span>{resource?.views}</span>
                        </span>
                      )}
                    </div>
                    
                    <Button variant="outline" size="sm">
                      {resource?.type === 'Tool' ? 'Use' : resource?.type === 'Video' || resource?.type === 'Webinar' ? 'Watch' : 'Download'}
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ResourceGrid;