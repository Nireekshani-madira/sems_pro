import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const SuccessStoriesGrid = ({ stories, isLoading }) => {
  if (isLoading) {
    return (
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)]?.map((_, index) => (
              <div key={index} className="bg-muted rounded-xl p-6 animate-pulse">
                <div className="w-full h-48 bg-gray-300 rounded-lg mb-4"></div>
                <div className="h-4 bg-gray-300 rounded mb-2"></div>
                <div className="h-4 bg-gray-300 rounded w-3/4 mb-4"></div>
                <div className="flex space-x-2 mb-4">
                  <div className="h-6 bg-gray-300 rounded-full w-16"></div>
                  <div className="h-6 bg-gray-300 rounded-full w-20"></div>
                </div>
                <div className="h-10 bg-gray-300 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-text-primary mb-2">Success Stories</h2>
            <p className="text-text-secondary">
              Showing {stories?.length} stories • Updated {new Date()?.toLocaleDateString()}
            </p>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" iconName="Download" iconPosition="left">
              Export Stories
            </Button>
            <Button variant="outline" size="sm" iconName="Share2" iconPosition="left">
              Share Collection
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stories?.map((story) => (
            <div key={story?.id} className="bg-white rounded-xl shadow-brand border border-border hover:shadow-brand-lg transition-all group">
              {/* Story Image */}
              <div className="relative overflow-hidden rounded-t-xl">
                <Image 
                  src={story?.image}
                  alt={`${story?.company} success story`}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    story?.featured ? 'bg-accent text-white' : 'bg-white/90 text-text-primary'
                  }`}>
                    {story?.featured ? 'Featured' : story?.industry}
                  </span>
                </div>
                {story?.hasVideo && (
                  <div className="absolute top-4 right-4">
                    <div className="w-8 h-8 bg-white/90 rounded-full flex items-center justify-center">
                      <Icon name="Play" size={16} className="text-primary ml-0.5" />
                    </div>
                  </div>
                )}
              </div>

              {/* Story Content */}
              <div className="p-6">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                    <Icon name="Building2" size={16} className="text-text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-primary">{story?.company}</h3>
                    <p className="text-sm text-text-secondary">{story?.size} • {story?.industry}</p>
                  </div>
                </div>

                <p className="text-text-secondary mb-4 line-clamp-3 leading-relaxed">
                  {story?.summary}
                </p>

                {/* Key Metrics */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  {story?.keyMetrics?.slice(0, 2)?.map((metric, index) => (
                    <div key={index} className="text-center p-3 bg-muted rounded-lg">
                      <div className={`text-lg font-bold ${metric?.color} mb-1`}>
                        {metric?.value}
                      </div>
                      <div className="text-xs text-text-secondary">{metric?.label}</div>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {story?.tags?.slice(0, 3)?.map((tag, index) => (
                    <span 
                      key={index}
                      className="bg-secondary/10 text-secondary px-2 py-1 rounded text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                  {story?.tags?.length > 3 && (
                    <span className="text-text-tertiary text-xs px-2 py-1">
                      +{story?.tags?.length - 3} more
                    </span>
                  )}
                </div>

                {/* CTA */}
                <Button 
                  variant="outline" 
                  fullWidth 
                  iconName="ArrowRight" 
                  iconPosition="right"
                  className="group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all"
                >
                  Read Full Story
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        {stories?.length >= 9 && (
          <div className="text-center mt-12">
            <Button variant="outline" size="lg" iconName="Plus" iconPosition="left">
              Load More Stories
            </Button>
            <p className="text-sm text-text-secondary mt-2">
              Showing 9 of 155+ success stories
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default SuccessStoriesGrid;