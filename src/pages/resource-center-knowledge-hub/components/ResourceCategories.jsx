import React from 'react';
import Icon from '../../../components/AppIcon';

const ResourceCategories = ({ activeCategory, onCategoryChange }) => {
  const categories = [
    {
      id: "all",
      name: "All Resources",
      icon: "Grid3X3",
      count: 150,
      description: "Complete resource library"
    },
    {
      id: "implementation",
      name: "Implementation Guides",
      icon: "Rocket",
      count: 35,
      description: "Step-by-step setup guides"
    },
    {
      id: "best-practices",
      name: "Best Practices",
      icon: "Star",
      count: 42,
      description: "Industry-proven strategies"
    },
    {
      id: "compliance",
      name: "Compliance Updates",
      icon: "Shield",
      count: 28,
      description: "Latest regulatory changes"
    },
    {
      id: "roi-tools",
      name: "ROI Tools",
      icon: "Calculator",
      count: 12,
      description: "Interactive calculators"
    },
    {
      id: "video-library",
      name: "Video Library",
      icon: "Play",
      count: 25,
      description: "Visual learning content"
    },
    {
      id: "templates",
      name: "Templates",
      icon: "FileText",
      count: 18,
      description: "Ready-to-use documents"
    },
    {
      id: "webinars",
      name: "Webinars",
      icon: "Video",
      count: 15,
      description: "Expert-led sessions"
    }
  ];

  return (
    <section className="py-12 bg-muted/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-text-primary mb-4">Browse by Category</h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Find exactly what you need with our organized resource categories
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories?.map((category) => (
            <button
              key={category?.id}
              onClick={() => onCategoryChange(category?.id)}
              className={`p-6 rounded-xl border-2 transition-all duration-300 text-left group hover:shadow-brand ${
                activeCategory === category?.id
                  ? 'border-primary bg-primary/5 shadow-brand'
                  : 'border-border bg-white hover:border-primary/30'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`p-2 rounded-lg ${
                  activeCategory === category?.id
                    ? 'bg-primary text-white' :'bg-muted text-text-secondary group-hover:bg-primary group-hover:text-white'
                } transition-colors`}>
                  <Icon name={category?.icon} size={20} />
                </div>
                <span className={`text-sm font-medium px-2 py-1 rounded-full ${
                  activeCategory === category?.id
                    ? 'bg-primary/10 text-primary' :'bg-muted text-text-tertiary'
                }`}>
                  {category?.count}
                </span>
              </div>
              
              <h3 className={`font-semibold mb-2 ${
                activeCategory === category?.id ? 'text-primary' : 'text-text-primary'
              }`}>
                {category?.name}
              </h3>
              
              <p className="text-sm text-text-secondary">
                {category?.description}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ResourceCategories;